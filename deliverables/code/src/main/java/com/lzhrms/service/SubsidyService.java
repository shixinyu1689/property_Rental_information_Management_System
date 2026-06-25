package com.lzhrms.service;

import com.lzhrms.common.BizException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SubsidyService {

    private final JdbcTemplate jdbcTemplate;

    public SubsidyService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Transactional
    public Map<String, Object> calculateAndSave(SubsidyApplyCommand command) {
        List<Map<String, Object>> rows = jdbcTemplate.queryForList("""
                SELECT lc.id, lc.tenant_user_id, lc.monthly_rent, lc.status, h.district
                FROM lease_contract lc
                JOIN house_info h ON lc.house_id = h.id
                WHERE lc.id = ?
                """, command.contractId());
        if (rows.isEmpty()) {
            throw new BizException("合同不存在");
        }

        Map<String, Object> contract = rows.get(0);
        if (!"ACTIVE".equals(String.valueOf(contract.get("status")))) {
            throw new BizException("仅生效合同可申请补助");
        }

        String district = String.valueOf(contract.get("district"));
        BigDecimal rent = new BigDecimal(String.valueOf(contract.get("monthly_rent")));

        List<Map<String, Object>> ruleRows = jdbcTemplate.queryForList("""
                SELECT subsidy_rate, rent_upper_limit
                FROM subsidy_rule
                WHERE employee_level = ? AND district = ?
                ORDER BY id DESC
                LIMIT 1
                """, command.employeeLevel(), district);
        if (ruleRows.isEmpty()) {
            throw new BizException("未找到匹配的补助规则");
        }

        Map<String, Object> rule = ruleRows.get(0);
        BigDecimal rate = new BigDecimal(String.valueOf(rule.get("subsidy_rate")));
        BigDecimal upperLimit = new BigDecimal(String.valueOf(rule.get("rent_upper_limit")));
        BigDecimal subsidyBase = rent.min(upperLimit);
        BigDecimal subsidyAmount = subsidyBase.multiply(rate).setScale(2, RoundingMode.HALF_UP);

        jdbcTemplate.update("""
                INSERT INTO subsidy_record(contract_id, applicant_user_id, employee_level, subsidy_base, subsidy_amount, status, audit_comment)
                VALUES (?, ?, ?, ?, ?, 'PENDING', ?)
                """,
                command.contractId(),
                contract.get("tenant_user_id"),
                command.employeeLevel(),
                subsidyBase,
                subsidyAmount,
                "系统自动核算，待财务审核"
        );

        Map<String, Object> result = new HashMap<>();
        result.put("district", district);
        result.put("rent", rent);
        result.put("subsidyRate", rate);
        result.put("upperLimit", upperLimit);
        result.put("subsidyBase", subsidyBase);
        result.put("subsidyAmount", subsidyAmount);
        return result;
    }

    public List<Map<String, Object>> querySubsidyByUser(Long applicantUserId) {
        return jdbcTemplate.queryForList("""
                SELECT id, contract_id, employee_level, subsidy_base, subsidy_amount, status, created_at
                FROM subsidy_record
                WHERE applicant_user_id = ?
                ORDER BY id DESC
                """, applicantUserId);
    }

    public record SubsidyApplyCommand(Long contractId, String employeeLevel) {
    }
}

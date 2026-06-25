package com.lzhrms.service;

import com.lzhrms.common.BizException;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LeaseService {

    private final JdbcTemplate jdbcTemplate;

    public LeaseService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Transactional
    public String signContract(LeaseCreateCommand command) {
        List<Map<String, Object>> houseRows = jdbcTemplate.queryForList(
                "SELECT id, monthly_rent, status FROM house_info WHERE id = ?",
                command.houseId()
        );
        if (houseRows.isEmpty()) {
            throw new BizException("房源不存在");
        }
        Map<String, Object> house = houseRows.get(0);
        String houseStatus = String.valueOf(house.get("status"));
        if (!"AVAILABLE".equals(houseStatus)) {
            throw new BizException("当前房源不可签约");
        }

        String contractNo = "LZHT-" + System.currentTimeMillis();
        jdbcTemplate.update("""
                INSERT INTO lease_contract(contract_no, house_id, tenant_user_id, start_date, end_date, monthly_rent, deposit, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, 'ACTIVE')
                """,
                contractNo,
                command.houseId(),
                command.tenantUserId(),
                command.startDate(),
                command.endDate(),
                command.monthlyRent(),
                command.deposit()
        );
        jdbcTemplate.update("UPDATE house_info SET status = 'RENTED' WHERE id = ?", command.houseId());
        return contractNo;
    }

    public List<Map<String, Object>> queryLeaseByTenant(Long tenantUserId) {
        return jdbcTemplate.queryForList("""
                SELECT lc.contract_no, h.district, h.address, lc.start_date, lc.end_date, lc.monthly_rent, lc.status
                FROM lease_contract lc
                JOIN house_info h ON lc.house_id = h.id
                WHERE lc.tenant_user_id = ?
                ORDER BY lc.id DESC
                """, tenantUserId);
    }

    public record LeaseCreateCommand(
            Long houseId,
            Long tenantUserId,
            java.time.LocalDate startDate,
            java.time.LocalDate endDate,
            java.math.BigDecimal monthlyRent,
            java.math.BigDecimal deposit
    ) {
    }
}

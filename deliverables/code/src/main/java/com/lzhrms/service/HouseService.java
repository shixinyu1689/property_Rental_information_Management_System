package com.lzhrms.service;

import com.lzhrms.common.BizException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class HouseService {

    private final JdbcTemplate jdbcTemplate;

    public HouseService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public Long addHouse(HouseCreateCommand command) {
        Integer ownerCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(1) FROM owner_info WHERE id = ? AND audit_status = 'APPROVED'",
                Integer.class,
                command.ownerId()
        );
        if (ownerCount == null || ownerCount == 0) {
            throw new BizException("房主不存在或尚未审核通过");
        }
        if (command.monthlyRent().compareTo(BigDecimal.ZERO) <= 0) {
            throw new BizException("月租金必须大于0");
        }

        jdbcTemplate.update("""
                INSERT INTO house_info(owner_id, district, address, area, house_type, decoration_level, monthly_rent, status, remark)
                VALUES (?, ?, ?, ?, ?, ?, ?, 'PENDING', ?)
                """,
                command.ownerId(),
                command.district(),
                command.address(),
                command.area(),
                command.houseType(),
                command.decorationLevel(),
                command.monthlyRent(),
                command.remark()
        );

        return jdbcTemplate.queryForObject("SELECT LAST_INSERT_ID()", Long.class);
    }

    public List<Map<String, Object>> queryAvailableHouses(String district, BigDecimal maxRent) {
        StringBuilder sql = new StringBuilder("""
                SELECT id, district, address, area, house_type, monthly_rent, status
                FROM house_info
                WHERE status = 'AVAILABLE'
                """);
        List<Object> params = new ArrayList<>();
        if (district != null && !district.isBlank()) {
            sql.append(" AND district = ?");
            params.add(district);
        }
        if (maxRent != null) {
            sql.append(" AND monthly_rent <= ?");
            params.add(maxRent);
        }
        sql.append(" ORDER BY monthly_rent ASC, id DESC");
        return jdbcTemplate.queryForList(sql.toString(), params.toArray());
    }

    public record HouseCreateCommand(
            Long ownerId,
            String district,
            String address,
            BigDecimal area,
            String houseType,
            String decorationLevel,
            BigDecimal monthlyRent,
            String remark
    ) {
    }
}

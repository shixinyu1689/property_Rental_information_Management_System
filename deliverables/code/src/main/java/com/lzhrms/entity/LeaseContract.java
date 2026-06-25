package com.lzhrms.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

public record LeaseContract(
        Long id,
        String contractNo,
        Long houseId,
        Long tenantUserId,
        LocalDate startDate,
        LocalDate endDate,
        BigDecimal monthlyRent,
        BigDecimal deposit,
        String status
) {
}

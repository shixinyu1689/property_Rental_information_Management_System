package com.lzhrms.entity;

import java.math.BigDecimal;

public record SubsidyRecord(
        Long id,
        Long contractId,
        Long applicantUserId,
        String employeeLevel,
        BigDecimal subsidyBase,
        BigDecimal subsidyAmount,
        String status,
        String auditComment
) {
}

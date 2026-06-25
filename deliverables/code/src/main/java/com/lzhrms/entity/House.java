package com.lzhrms.entity;

import java.math.BigDecimal;

public record House(
        Long id,
        Long ownerId,
        String district,
        String address,
        BigDecimal area,
        String houseType,
        String decorationLevel,
        BigDecimal monthlyRent,
        String status,
        String remark
) {
}

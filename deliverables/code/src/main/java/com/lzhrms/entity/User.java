package com.lzhrms.entity;

public record User(
        Long id,
        String username,
        String password,
        String realName,
        String roleCode,
        String phone,
        Integer status
) {
}

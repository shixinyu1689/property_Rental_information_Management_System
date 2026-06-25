package com.lzhrms.service;

import com.lzhrms.common.BizException;
import com.lzhrms.security.PasswordUtil;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final JdbcTemplate jdbcTemplate;

    public AuthService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public Map<String, Object> login(String username, String password) {
        List<Map<String, Object>> users = jdbcTemplate.queryForList(
                "SELECT id, username, password, real_name, role_code, status FROM sys_user WHERE username = ?",
                username
        );
        if (users.isEmpty()) {
            throw new BizException("账号不存在");
        }

        Map<String, Object> user = users.get(0);
        Integer status = ((Number) user.get("status")).intValue();
        if (status == 0) {
            throw new BizException("账号已被禁用");
        }
        String storedPassword = String.valueOf(user.get("password"));
        if (!PasswordUtil.matches(password, storedPassword)) {
            throw new BizException("用户名或密码错误");
        }

        Map<String, Object> result = new HashMap<>();
        result.put("userId", user.get("id"));
        result.put("username", user.get("username"));
        result.put("realName", user.get("real_name"));
        result.put("roleCode", user.get("role_code"));
        result.put("token", "DEMO-" + user.get("id") + "-" + System.currentTimeMillis());
        return result;
    }
}

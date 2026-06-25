package com.lzhrms.controller;

import com.lzhrms.common.ApiResponse;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public ApiResponse<Map<String, Object>> index() {
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("systemName", "房屋租赁信息管理系统");
        data.put("city", "兰州");
        data.put("status", "running");
        data.put("suggestedApis", new String[]{
                "/api/auth/login",
                "/api/houses/available",
                "/api/leases/tenant/{tenantUserId}",
                "/api/subsidies/user/{userId}"
        });
        return ApiResponse.success(data);
    }
}

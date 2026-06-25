package com.lzhrms.controller;

import com.lzhrms.common.ApiResponse;
import com.lzhrms.service.LeaseService;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/leases")
public class LeaseController {

    private final LeaseService leaseService;

    public LeaseController(LeaseService leaseService) {
        this.leaseService = leaseService;
    }

    @PostMapping("/sign")
    public ApiResponse<String> signContract(@RequestBody LeaseCreateRequest request) {
        LeaseService.LeaseCreateCommand command = new LeaseService.LeaseCreateCommand(
                request.houseId(),
                request.tenantUserId(),
                request.startDate(),
                request.endDate(),
                request.monthlyRent(),
                request.deposit()
        );
        return ApiResponse.success(leaseService.signContract(command));
    }

    @GetMapping("/tenant/{tenantUserId}")
    public ApiResponse<List<Map<String, Object>>> queryByTenant(@PathVariable Long tenantUserId) {
        return ApiResponse.success(leaseService.queryLeaseByTenant(tenantUserId));
    }

    public record LeaseCreateRequest(
            Long houseId,
            Long tenantUserId,
            LocalDate startDate,
            LocalDate endDate,
            BigDecimal monthlyRent,
            BigDecimal deposit
    ) {
    }
}

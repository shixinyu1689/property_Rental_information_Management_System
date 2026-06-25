package com.lzhrms.controller;

import com.lzhrms.common.ApiResponse;
import com.lzhrms.service.SubsidyService;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/subsidies")
public class SubsidyController {

    private final SubsidyService subsidyService;

    public SubsidyController(SubsidyService subsidyService) {
        this.subsidyService = subsidyService;
    }

    @PostMapping("/apply")
    public ApiResponse<Map<String, Object>> apply(@RequestBody SubsidyApplyRequest request) {
        SubsidyService.SubsidyApplyCommand command = new SubsidyService.SubsidyApplyCommand(
                request.contractId(),
                request.employeeLevel()
        );
        return ApiResponse.success(subsidyService.calculateAndSave(command));
    }

    @GetMapping("/user/{userId}")
    public ApiResponse<List<Map<String, Object>>> queryByUser(@PathVariable Long userId) {
        return ApiResponse.success(subsidyService.querySubsidyByUser(userId));
    }

    public record SubsidyApplyRequest(Long contractId, String employeeLevel) {
    }
}

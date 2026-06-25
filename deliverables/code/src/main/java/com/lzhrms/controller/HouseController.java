package com.lzhrms.controller;

import com.lzhrms.common.ApiResponse;
import com.lzhrms.service.HouseService;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/houses")
public class HouseController {

    private final HouseService houseService;

    public HouseController(HouseService houseService) {
        this.houseService = houseService;
    }

    @PostMapping
    public ApiResponse<Long> addHouse(@RequestBody HouseCreateRequest request) {
        HouseService.HouseCreateCommand command = new HouseService.HouseCreateCommand(
                request.ownerId(),
                request.district(),
                request.address(),
                request.area(),
                request.houseType(),
                request.decorationLevel(),
                request.monthlyRent(),
                request.remark()
        );
        return ApiResponse.success(houseService.addHouse(command));
    }

    @GetMapping("/available")
    public ApiResponse<List<Map<String, Object>>> queryAvailableHouses(
            @RequestParam(required = false) String district,
            @RequestParam(required = false) BigDecimal maxRent) {
        return ApiResponse.success(houseService.queryAvailableHouses(district, maxRent));
    }

    public record HouseCreateRequest(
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

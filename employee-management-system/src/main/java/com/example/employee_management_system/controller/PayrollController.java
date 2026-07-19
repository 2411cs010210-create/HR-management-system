package com.example.employee_management_system.controller;

import com.example.employee_management_system.entity.Payroll;
import com.example.employee_management_system.service.PayrollService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins="http://localhost:5173")
public class PayrollController {

    private final PayrollService service;

    public PayrollController(PayrollService service){
        this.service=service;
    }

    @GetMapping
    public List<Payroll> getAllPayroll(){
        return service.getAllPayroll();
    }

    @PostMapping
    public Payroll savePayroll(@RequestBody Payroll payroll){
        return service.savePayroll(payroll);
    }

    @GetMapping("/{id}")
    public Payroll getPayrollById(@PathVariable Long id){
        return service.getPayrollById(id);
    }

    @DeleteMapping("/{id}")
    public String deletePayroll(@PathVariable Long id){
        service.deletePayroll(id);
        return "Payroll Deleted Successfully";
    }
}
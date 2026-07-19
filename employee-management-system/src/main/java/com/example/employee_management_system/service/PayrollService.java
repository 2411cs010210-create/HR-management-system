package com.example.employee_management_system.service;

import com.example.employee_management_system.entity.Payroll;
import com.example.employee_management_system.repository.PayrollRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PayrollService {

    private final PayrollRepository repository;

    public PayrollService(PayrollRepository repository){
        this.repository=repository;
    }

    public List<Payroll> getAllPayroll(){
        return repository.findAll();
    }

    public Payroll getPayrollById(Long id){
        return repository.findById(id).orElse(null);
    }

    public Payroll savePayroll(Payroll payroll){
        return repository.save(payroll);
    }

    public void deletePayroll(Long id){
        repository.deleteById(id);
    }
}
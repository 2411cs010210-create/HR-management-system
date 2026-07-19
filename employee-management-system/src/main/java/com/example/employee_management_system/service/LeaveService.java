package com.example.employee_management_system.service;

import com.example.employee_management_system.entity.Leave;
import com.example.employee_management_system.repository.LeaveRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveService {

    private final LeaveRepository repository;

    public LeaveService(LeaveRepository repository) {
        this.repository = repository;
    }

    // Get all leave requests
    public List<Leave> getAllLeaves() {
        return repository.findAll();
    }

    // Get leave by ID
    public Leave getLeaveById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // Save leave
    public Leave saveLeave(Leave leave) {
        return repository.save(leave);
    }

    // Update leave
    public Leave updateLeave(Long id, Leave leave) {

        Leave existing = repository.findById(id).orElse(null);

        if (existing != null) {

            existing.setEmployeeName(leave.getEmployeeName());
            existing.setLeaveType(leave.getLeaveType());
            existing.setFromDate(leave.getFromDate());
            existing.setToDate(leave.getToDate());
            existing.setReason(leave.getReason());
            existing.setStatus(leave.getStatus());

            return repository.save(existing);
        }

        return null;
    }

    // Delete leave
    public void deleteLeave(Long id) {
        repository.deleteById(id);
    }

}
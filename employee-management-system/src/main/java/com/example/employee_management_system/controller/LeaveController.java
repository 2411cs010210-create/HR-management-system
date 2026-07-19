package com.example.employee_management_system.controller;

import com.example.employee_management_system.entity.Leave;
import com.example.employee_management_system.service.LeaveService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "http://localhost:5173")
public class LeaveController {

    private final LeaveService service;

    public LeaveController(LeaveService service) {
        this.service = service;
    }

    // Get all leave requests
    @GetMapping
    public ResponseEntity<List<Leave>> getAllLeaves() {
        return ResponseEntity.ok(service.getAllLeaves());
    }

    // Get leave by ID
    @GetMapping("/{id}")
    public ResponseEntity<Leave> getLeaveById(@PathVariable Long id) {

        Leave leave = service.getLeaveById(id);

        if (leave == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(leave);
    }

    // Add new leave
    @PostMapping
    public ResponseEntity<Leave> addLeave(@RequestBody Leave leave) {

        Leave savedLeave = service.saveLeave(leave);

        return ResponseEntity.ok(savedLeave);
    }

    // Update leave
    @PutMapping("/{id}")
    public ResponseEntity<Leave> updateLeave(@PathVariable Long id,
                                             @RequestBody Leave leave) {

        Leave updatedLeave = service.updateLeave(id, leave);

        if (updatedLeave == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedLeave);
    }

    // Delete leave
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteLeave(@PathVariable Long id) {

        service.deleteLeave(id);

        return ResponseEntity.ok("Leave Deleted Successfully");
    }

}
package com.example.employee_management_system.service;


import com.example.employee_management_system.entity.Attendance;
import com.example.employee_management_system.repository.AttendanceRepository;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class AttendanceService {


    private final AttendanceRepository repository;


    public AttendanceService(AttendanceRepository repository) {
        this.repository = repository;
    }


    // Get all attendance
    public List<Attendance> getAllAttendance() {
        return repository.findAll();
    }


    // Get attendance by id
    public Attendance getAttendanceById(Long id) {

        return repository.findById(id)
                .orElse(null);
    }


    // Save attendance
    public Attendance saveAttendance(Attendance attendance) {

        return repository.save(attendance);
    }


    // Delete attendance

    public void deleteAttendance(Long id) {

        repository.deleteById(id);
    }

}
package com.example.employee_management_system.controller;

import com.example.employee_management_system.entity.Attendance;
import com.example.employee_management_system.service.AttendanceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {


    private final AttendanceService attendanceService;


    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }


    @GetMapping
    public List<Attendance> getAllAttendance(){

        return attendanceService.getAllAttendance();

    }


    @PostMapping
    public Attendance saveAttendance(
            @RequestBody Attendance attendance){

        return attendanceService.saveAttendance(attendance);

    }


    @GetMapping("/{id}")
    public Attendance getAttendanceById(
            @PathVariable Long id){

        return attendanceService.getAttendanceById(id);

    }


    @DeleteMapping("/{id}")
    public String deleteAttendance(
            @PathVariable Long id){

        attendanceService.deleteAttendance(id);

        return "Deleted Successfully";
    }

}
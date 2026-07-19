package com.example.employee_management_system.controller;

import com.example.employee_management_system.entity.Salary;
import com.example.employee_management_system.service.SalaryService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class SalaryController {

    private final SalaryService service;

    public SalaryController(SalaryService service) {
        this.service = service;
    }

    // =========================
    // SALARY LIST
    // =========================

    @GetMapping("/salary")
    public String viewSalary(Model model) {

        model.addAttribute("listSalary", service.getAllSalaries());

        return "salary-list";
    }

    // =========================
    // OPEN ADD SALARY PAGE
    // =========================

    @GetMapping("/add-salary")
    public String showAddSalaryForm(Model model) {

        Salary salary = new Salary();

        model.addAttribute("salary", salary);

        return "add-salary";
    }

    // =========================
    // SAVE SALARY
    // =========================

    @PostMapping("/save-salary")
    public String saveSalary(@ModelAttribute("salary") Salary salary) {

        service.saveSalary(salary);

        return "redirect:/salary";
    }

    // =========================
    // EDIT SALARY
    // =========================

    @GetMapping("/edit-salary/{id}")
    public String showEditSalaryForm(@PathVariable Long id,
                                     Model model) {

        Salary salary = service.getSalaryById(id);

        model.addAttribute("salary", salary);

        return "edit-salary";
    }

    // =========================
    // DELETE SALARY
    // =========================

    @GetMapping("/delete-salary/{id}")
    public String deleteSalary(@PathVariable Long id) {

        service.deleteSalary(id);

        return "redirect:/salary";
    }

}
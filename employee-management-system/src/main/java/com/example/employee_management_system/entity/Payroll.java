package com.example.employee_management_system.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name="payroll")
public class Payroll {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="employee_name")
    private String employeeName;

    private String department;

    @Column(name="basic_salary")
    private BigDecimal basicSalary;

    private BigDecimal bonus;

    private BigDecimal deductions;

    @Column(name="net_salary")
    private BigDecimal netSalary;

    @Column(name="payment_date")
    private LocalDate paymentDate;

    public Payroll(){}

    public Long getId(){ return id; }
    public void setId(Long id){ this.id=id; }

    public String getEmployeeName(){ return employeeName; }
    public void setEmployeeName(String employeeName){ this.employeeName=employeeName; }

    public String getDepartment(){ return department; }
    public void setDepartment(String department){ this.department=department; }

    public BigDecimal getBasicSalary(){ return basicSalary; }
    public void setBasicSalary(BigDecimal basicSalary){ this.basicSalary=basicSalary; }

    public BigDecimal getBonus(){ return bonus; }
    public void setBonus(BigDecimal bonus){ this.bonus=bonus; }

    public BigDecimal getDeductions(){ return deductions; }
    public void setDeductions(BigDecimal deductions){ this.deductions=deductions; }

    public BigDecimal getNetSalary(){ return netSalary; }
    public void setNetSalary(BigDecimal netSalary){ this.netSalary=netSalary; }

    public LocalDate getPaymentDate(){ return paymentDate; }
    public void setPaymentDate(LocalDate paymentDate){ this.paymentDate=paymentDate; }
}

package net.javaguides.springboot.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Employee;
import net.javaguides.springboot.repository.EmployeeRepository;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/v1/")
public class EmployeeController {

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping("/employees")
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @PostMapping("/employees")
    public ResponseEntity<?> createEmployee(
            @Valid @RequestBody Employee employee) {

        normalizeEmployee(employee);
// Check duplicate email FIRST
if (employee.getEmailId() != null &&
        employeeRepository.existsByEmailIdIgnoreCase(
                employee.getEmailId())) {

    return duplicateError("Email address already exists");
}

// Check duplicate phone SECOND
if (employeeRepository.existsByPhoneNumber(
        employee.getPhoneNumber())) {

    return duplicateError("Phone number already exists");
}
        Employee savedEmployee = employeeRepository.save(employee);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedEmployee);
    }

    @GetMapping("/employees/{id}")
    public Employee getEmployeeById(@PathVariable Long id) {

        return employeeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Employee not found with id: " + id));
    }

    @PutMapping("/employees/{id}")
    public ResponseEntity<?> updateEmployee(
            @PathVariable Long id,
            @Valid @RequestBody Employee employeeDetails) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Employee not found with id: " + id));

        normalizeEmployee(employeeDetails);

// Check duplicate email FIRST
if (employeeDetails.getEmailId() != null &&
        employeeRepository.existsByEmailIdIgnoreCaseAndIdNot(
                employeeDetails.getEmailId(), id)) {

    return duplicateError("Email address already exists");
}

// Check duplicate phone SECOND
if (employeeRepository.existsByPhoneNumberAndIdNot(
        employeeDetails.getPhoneNumber(), id)) {

    return duplicateError("Phone number already exists");
}

        employee.setFirstName(employeeDetails.getFirstName());
        employee.setLastName(employeeDetails.getLastName());
        employee.setEmailId(employeeDetails.getEmailId());
        employee.setDepartment(employeeDetails.getDepartment());
        employee.setJobRole(employeeDetails.getJobRole());
        employee.setPhoneNumber(employeeDetails.getPhoneNumber());
        employee.setJoiningDate(employeeDetails.getJoiningDate());

        Employee updatedEmployee = employeeRepository.save(employee);

        return ResponseEntity.ok(updatedEmployee);
    }

    @DeleteMapping("/employees/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Employee not found with id: " + id));

        employeeRepository.delete(employee);

        return ResponseEntity.noContent().build();
    }

    private void normalizeEmployee(Employee employee) {

        employee.setFirstName(employee.getFirstName().trim());
        employee.setLastName(employee.getLastName().trim());
        employee.setDepartment(employee.getDepartment().trim());
        employee.setJobRole(employee.getJobRole().trim());
        employee.setPhoneNumber(employee.getPhoneNumber().trim());

        if (employee.getEmailId() != null) {
            String email = employee.getEmailId().trim().toLowerCase();

            employee.setEmailId(email.isEmpty() ? null : email);
        }
    }

    private ResponseEntity<Map<String, String>> duplicateError(
            String message) {

        Map<String, String> error = new HashMap<>();
        error.put("message", message);

        return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
    }
}
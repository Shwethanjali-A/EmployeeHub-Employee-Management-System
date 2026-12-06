
package net.javaguides.springboot.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import net.javaguides.springboot.model.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Check whether phone number already exists
    boolean existsByPhoneNumber(String phoneNumber);

    // Check duplicate phone number excluding current employee
    boolean existsByPhoneNumberAndIdNot(String phoneNumber, Long id);

    // Check whether email already exists (case-insensitive)
    boolean existsByEmailIdIgnoreCase(String emailId);

    // Check duplicate email excluding current employee
    boolean existsByEmailIdIgnoreCaseAndIdNot(String emailId, Long id);
}

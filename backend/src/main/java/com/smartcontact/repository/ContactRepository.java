package com.smartcontact.repository;

import com.smartcontact.model.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {
    List<Contact> findTop5ByOrderByCreatedAtDesc();
    long countByCategoryIgnoreCase(String category);
    long countByFavouriteTrue();
}

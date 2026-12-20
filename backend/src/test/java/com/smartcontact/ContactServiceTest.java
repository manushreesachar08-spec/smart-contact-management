package com.smartcontact;

import com.smartcontact.model.Contact;
import com.smartcontact.repository.ContactRepository;
import com.smartcontact.service.ContactService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ContactServiceTest {

    @Mock
    private ContactRepository contactRepository;

    @InjectMocks
    private ContactService contactService;

    private Contact sampleContact;

    @BeforeEach
    void setUp() {
        sampleContact = new Contact();
        sampleContact.setId(1L);
        sampleContact.setFullName("Aarav Sharma");
        sampleContact.setPhone("+91 9876543210");
        sampleContact.setEmail("aarav@example.com");
        sampleContact.setCompany("TechCorp");
        sampleContact.setCategory("Professional");
        sampleContact.setFavourite(true);
    }

    @Test
    void testCreateContact() {
        when(contactRepository.save(any(Contact.class))).thenReturn(sampleContact);
        Contact created = contactService.createContact(sampleContact);
        assertNotNull(created);
        assertEquals("Aarav Sharma", created.getFullName());
        verify(contactRepository, times(1)).save(sampleContact);
    }

    @Test
    void testGetAllContacts() {
        when(contactRepository.findAll()).thenReturn(List.of(sampleContact));
        List<Contact> contacts = contactService.getAllContacts();
        assertEquals(1, contacts.size());
        assertEquals("TechCorp", contacts.get(0).getCompany());
    }

    @Test
    void testUpdateContact() {
        when(contactRepository.findById(1L)).thenReturn(Optional.of(sampleContact));
        when(contactRepository.save(any(Contact.class))).thenReturn(sampleContact);

        Contact updated = new Contact();
        updated.setFullName("Aarav S.");
        updated.setPhone("+91 9876543210");
        updated.setCategory("Personal");

        Optional<Contact> result = contactService.updateContact(1L, updated);
        assertTrue(result.isPresent());
        assertEquals("Aarav S.", result.get().getFullName());
    }

    @Test
    void testDeleteContact() {
        when(contactRepository.existsById(1L)).thenReturn(true);
        boolean deleted = contactService.deleteContact(1L);
        assertTrue(deleted);
        verify(contactRepository, times(1)).deleteById(1L);
    }
}

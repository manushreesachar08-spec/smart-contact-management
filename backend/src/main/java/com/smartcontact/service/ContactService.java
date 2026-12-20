package com.smartcontact.service;

import com.smartcontact.model.Contact;
import com.smartcontact.repository.ContactRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.*;

@Service
public class ContactService {

    private final ContactRepository contactRepository;

    public ContactService(ContactRepository contactRepository) {
        this.contactRepository = contactRepository;
    }

    public List<Contact> getAllContacts() {
        return contactRepository.findAll();
    }

    public Optional<Contact> getContactById(Long id) {
        return contactRepository.findById(id);
    }

    public Contact createContact(Contact contact) {
        if (contact.getCategory() == null || contact.getCategory().isBlank()) {
            contact.setCategory("Personal");
        }
        return contactRepository.save(contact);
    }

    public Optional<Contact> updateContact(Long id, Contact updated) {
        return contactRepository.findById(id).map(existing -> {
            existing.setFullName(updated.getFullName());
            existing.setPhone(updated.getPhone());
            existing.setEmail(updated.getEmail());
            existing.setCompany(updated.getCompany());
            existing.setAddress(updated.getAddress());
            existing.setCategory(updated.getCategory() != null && !updated.getCategory().isBlank()
                    ? updated.getCategory() : "Personal");
            existing.setNotes(updated.getNotes());
            existing.setFavourite(updated.isFavourite());
            return contactRepository.save(existing);
        });
    }

    public boolean deleteContact(Long id) {
        if (!contactRepository.existsById(id)) {
            return false;
        }
        contactRepository.deleteById(id);
        return true;
    }

    public Optional<Contact> toggleFavourite(Long id) {
        return contactRepository.findById(id).map(contact -> {
            contact.setFavourite(!contact.isFavourite());
            return contactRepository.save(contact);
        });
    }

    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalContacts", contactRepository.count());
        stats.put("personalContacts", contactRepository.countByCategoryIgnoreCase("Personal"));
        stats.put("professionalContacts", contactRepository.countByCategoryIgnoreCase("Professional"));
        stats.put("favouriteContacts", contactRepository.countByFavouriteTrue());
        stats.put("recentContacts", contactRepository.findTop5ByOrderByCreatedAtDesc());
        return stats;
    }

    public String exportContactsToCsv() {
        List<Contact> contacts = contactRepository.findAll();
        StringBuilder sb = new StringBuilder();
        sb.append("Full Name,Phone,Email,Company,Address,Category,Notes,Favourite\n");
        for (Contact c : contacts) {
            sb.append(escapeCsv(c.getFullName())).append(",")
              .append(escapeCsv(c.getPhone())).append(",")
              .append(escapeCsv(c.getEmail())).append(",")
              .append(escapeCsv(c.getCompany())).append(",")
              .append(escapeCsv(c.getAddress())).append(",")
              .append(escapeCsv(c.getCategory())).append(",")
              .append(escapeCsv(c.getNotes())).append(",")
              .append(c.isFavourite()).append("\n");
        }
        return sb.toString();
    }

    public int importContactsFromCsv(MultipartFile file) {
        int count = 0;
        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8))) {
            String line;
            boolean isHeader = true;
            while ((line = reader.readLine()) != null) {
                if (isHeader) {
                    isHeader = false;
                    continue;
                }
                if (line.isBlank()) continue;
                String[] cols = parseCsvLine(line);
                if (cols.length < 2 || cols[0].isBlank() || cols[1].isBlank()) continue;

                Contact contact = new Contact();
                contact.setFullName(cols[0].trim());
                contact.setPhone(cols[1].trim());
                contact.setEmail(cols.length > 2 ? cols[2].trim() : "");
                contact.setCompany(cols.length > 3 ? cols[3].trim() : "");
                contact.setAddress(cols.length > 4 ? cols[4].trim() : "");
                contact.setCategory(cols.length > 5 && !cols[5].isBlank() ? cols[5].trim() : "Personal");
                contact.setNotes(cols.length > 6 ? cols[6].trim() : "");
                contact.setFavourite(cols.length > 7 && Boolean.parseBoolean(cols[7].trim()));
                contactRepository.save(contact);
                count++;
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse CSV file: " + e.getMessage(), e);
        }
        return count;
    }

    private String escapeCsv(String value) {
        if (value == null) return "";
        String escaped = value.replace("\"", "\"\"");
        if (escaped.contains(",") || escaped.contains("\"") || escaped.contains("\n")) {
            return "\"" + escaped + "\"";
        }
        return escaped;
    }

    private String[] parseCsvLine(String line) {
        List<String> result = new ArrayList<>();
        StringBuilder current = new StringBuilder();
        boolean inQuotes = false;
        for (int i = 0; i < line.length(); i++) {
            char ch = line.charAt(i);
            if (ch == '"') {
                inQuotes = !inQuotes;
            } else if (ch == ',' && !inQuotes) {
                result.add(current.toString());
                current.setLength(0);
            } else {
                current.append(ch);
            }
        }
        result.add(current.toString());
        return result.toArray(new String[0]);
    }
}

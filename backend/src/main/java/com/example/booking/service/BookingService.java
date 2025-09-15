package com.example.booking.service;

import com.example.booking.model.Booking;
import com.example.booking.repository.BookingRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BookingService {
    private final BookingRepository repository;
    public BookingService(BookingRepository repository) { this.repository = repository; }

    public Booking create(Booking booking) {
        booking.setStatus("CREATED");
        return repository.save(booking);
    }
    public List<Booking> findAll() { return repository.findAll(); }
    public Booking findById(Long id) { return repository.findById(id).orElseThrow(); }
    public Booking update(Long id, Booking booking) {
        Booking existing = findById(id);
        existing.setSeatNumber(booking.getSeatNumber());
        existing.setStatus(booking.getStatus());
        return repository.save(existing);
    }
    public void delete(Long id) { repository.deleteById(id); }
}

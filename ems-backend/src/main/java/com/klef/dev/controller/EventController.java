package com.klef.dev.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import com.klef.dev.entity.Event;
import com.klef.dev.service.EventService;

@RestController
@RequestMapping("/eventapi")
//@CrossOrigin(origins = "*")
@CrossOrigin(origins = "http://localhost:5173")

public class EventController {

    @Autowired
    private EventService eventService;

    // Home mapping as required
    @GetMapping("/")
    public ResponseEntity<String> home() {
        return new ResponseEntity<>("EMS Backend Running...", HttpStatus.OK);
    }

    @PostMapping("/add")
    public ResponseEntity<Event> addEvent(@RequestBody Event event) {
        Event savedEvent = eventService.addEvent(event);
        return new ResponseEntity<>(savedEvent, HttpStatus.CREATED);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Event>> getAllEvents() {
        List<Event> events = eventService.getAllEvents();
        return new ResponseEntity<>(events, HttpStatus.OK);
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<Object> getEventById(@PathVariable int id) {
        Event event = eventService.getEventById(id);
        if (event != null)
            return new ResponseEntity<>(event, HttpStatus.OK);
        else
            return new ResponseEntity<>("Event with ID " + id + " not found.", HttpStatus.NOT_FOUND);
    }

    @PutMapping("/update")
    public ResponseEntity<Object> updateEvent(@RequestBody Event event) {
        Event existing = eventService.getEventById(event.getId());
        if (existing != null) {
            Event updatedEvent = eventService.updateEvent(event);
            return new ResponseEntity<>(updatedEvent, HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Cannot update. Event with ID " + event.getId() + " not found.", HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Object> deleteEvent(@PathVariable int id) {
        Event existing = eventService.getEventById(id);
        if (existing != null) {
            eventService.deleteEventById(id);
            return new ResponseEntity<>("Event with ID " + id + " deleted successfully.", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Cannot delete. Event with ID " + id + " not found.", HttpStatus.NOT_FOUND);
        }
    }
}

package com.vaccination.vaccinationbooking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vaccination.vaccinationbooking.bean.Member;
import com.vaccination.vaccinationbooking.dao.MemberDao;
import com.vaccination.vaccinationbooking.service.BookingUserService;
@RestController
@RequestMapping("/vbs")
@CrossOrigin(origins = "http://localhost:3000")
public class MemberController {
    @Autowired
    private BookingUserService service;

    @Autowired
    private MemberDao memberDao;

    @GetMapping("/member") 
    public List<Member> displayAllMembers() { 
        return memberDao.getAllMembers();
    }

    @PostMapping("/member") 
    public void saveMember(@RequestBody Member member) { 
        String username = service.getUserId();
        String email = service.getEmail();
        member.setUsername(username); 
        member.setEmail(email); 
        member.setStatus("true");
        System.out.println("Username: " + username);
        System.out.println("Email: " + email);
        memberDao.save(member); 
    }

    @PutMapping("/member") 
    public void updateMember(@RequestBody Member member) { 
        memberDao.save(member); 
    }

    @GetMapping("/member/{id}") 
    public Member displayMemberById(@PathVariable String id) { 
        return memberDao.getMemberById(id); 
    }

    /*@DeleteMapping("/member/{id}") 
    public void deleteMemberById(@PathVariable String id) { 
        memberDao.deleteMemberById(id); 
    }*/

    @GetMapping("/member-id")
    public String generateMemberId() {
    return memberDao.generateMemberId();
    }

 @GetMapping("/member-other")
public List<Member> getCurrentMembers() {
    return memberDao.getCurrentMembers();
}

@GetMapping("/member-status")
public String getMemberStatusByUsername() {
    String username = service.getUserId();
    return memberDao.getMemberStatusByUsername(username);
}

@GetMapping("/member-me")
public Member getMemberByUsername() {
    String username = service.getUserId();
    return memberDao.getMemberByUsername(username);
}
    
    
}

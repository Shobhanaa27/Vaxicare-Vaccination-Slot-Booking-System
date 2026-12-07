package com.vaccination.vaccinationbooking.dao;

import java.util.List;

import com.vaccination.vaccinationbooking.bean.Member;

public interface MemberDao {
    public void save(Member member);
public Member getMemberById(String id);
/*public void deleteMemberById(String id);*/
public List<Member> getAllMembers();
public String generateMemberId();
public List<Member> getCurrentMembers();
public String getMemberStatusByUsername(String username);
public Member getMemberByUsername(String username);

    
} 

package com.vaccination.vaccinationbooking.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.vaccination.vaccinationbooking.bean.Member;

public interface MemberRepository extends JpaRepository<Member, String> {
    @Query("select max(memberId) from Member")
public String getMaxMemberId();

@Query("select a from Member a where a.status='true'")
public List<Member> getCurrentMembers();

@Query("select status from Member where username =?1")
public String getMemberStatusByUsername(String username);

@Query("SELECT a FROM Member a WHERE a.username = ?1")
Member getMemberByUsername(String username);

}

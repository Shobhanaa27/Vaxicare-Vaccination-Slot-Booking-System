package com.vaccination.vaccinationbooking.dao;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;

import com.vaccination.vaccinationbooking.bean.Member;


@Service
@Repository
public class MemberDaoImpl implements MemberDao{

    @Autowired
private MemberRepository repository;

@Override
public void save(Member member) {
    repository.save(member);
}

@Override
public Member getMemberById(String id) {
    return repository.findById(id).get();
}

/*@Override
public void deleteMemberById(String id) {
    repository.deleteById(id);
}*/

@Override
public List<Member> getAllMembers() {
    return repository.findAll();
}

@Override
public String generateMemberId() {
    Long id = 0L;
    String val = repository.getMaxMemberId();
    if (val == null)
        id = 1000001L;
    else {
        id = Long.parseLong(val.substring(1));
        id++;
    }
    String newId = "M" + id; // Changed prefix to "M" for Member
    return newId;
}

@Override
public List<Member> getCurrentMembers() {
    return repository.getCurrentMembers();
}

@Override
public String getMemberStatusByUsername(String username) {
    return repository.getMemberStatusByUsername(username);
}

@Override
public Member getMemberByUsername(String username) {
    return repository.getMemberByUsername(username);
}
}

package com.vaccination.vaccinationbooking.bean;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "member")
public class Member {
    @Id
    private String memberId;
    private String username;
    private String email;
    private String memberName;
    private String address;
    private Long mobile;
    private String occupation;
    private String status;
    public Member(String memberId, String username, String email, String memberName, String address, Long mobile,
            String occupation, String status) {
        this.memberId = memberId;
        this.username = username;
        this.email = email;
        this.memberName = memberName;
        this.address = address;
        this.mobile = mobile;
        this.occupation = occupation;
        this.status = status;
    }

    public Member() {
        super();
    }
    public String getMemberId() {
        return memberId;
    }
    public void setMemberId(String memberId) {
        this.memberId = memberId;
    }
    public String getUsername() {
        return username;
    }
    public void setUsername(String username) {
        this.username = username;
    }
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    public String getmemberName() {
        return memberName;
    }
    public void setmemberName(String memberName) {
        this.memberName = memberName;
    }
    public String getAddress() {
        return address;
    }
    public void setAddress(String address) {
        this.address = address;
    }
    public Long getMobile() {
        return mobile;
    }
    public void setMobile(Long mobile) {
        this.mobile = mobile;
    }
    public String getOccupation() {
        return occupation;
    }
    public void setOccupation(String occupation) {
        this.occupation = occupation;
    }
    public String getStatus() {
        return status;
    }
    public void setStatus(String status) {
        this.status = status;
    }
    @Override
    public String toString() {
        return "Member [memberId=" + memberId + ", username=" + username + ", email=" + email + ", memberName="
                + memberName + ", address=" + address + ", mobile=" + mobile + ", occupation=" + occupation
                + ", status=" + status + "]";
    }

    
}

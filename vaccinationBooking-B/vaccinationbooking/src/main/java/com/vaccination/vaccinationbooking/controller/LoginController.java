package com.vaccination.vaccinationbooking.controller;
import org.springframework.security.core.Authentication;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.vaccination.vaccinationbooking.bean.BookingUser;
import com.vaccination.vaccinationbooking.config.EncoderConfig;
import com.vaccination.vaccinationbooking.dao.BookingUserRepository;
import com.vaccination.vaccinationbooking.service.BookingUserService;

@RestController
@RequestMapping("/vbs")
@CrossOrigin(origins = "http://localhost:3000")
public class LoginController {
    @Autowired
	private BookingUserService service;
	@Autowired
	private BookingUserRepository BookingUserRepository;
	
	@Autowired
	private EncoderConfig econfig;
	
	@Autowired
    private AuthenticationManager authenticationManager;

	@PostMapping("/login")    
	public ResponseEntity<String> registerNewUser(@RequestBody BookingUser user) {
	    PasswordEncoder bCrypt = econfig.passwordEncoder();
	    String encodedPassword = bCrypt.encode(user.getPassword());
	    user.setPassword(encodedPassword);
	    
	    
		// Save to DB (assuming you have a repository)
	    BookingUserRepository.save(user);
	    
	    return ResponseEntity.ok("User registered successfully");
	}

	
	@GetMapping("/login/{userId}/{password}")
	public String validateUser(@PathVariable String userId,@PathVariable String password) {
		String category="false";
		try {
			Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(userId, password));
	 	    category=service.getCategory();
	        SecurityContextHolder.getContext().setAuthentication(authentication);
		}
		catch(Exception ex) {}
			return category;
		
		
	}
}

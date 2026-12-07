package com.vaccination.vaccinationbooking.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;


import com.vaccination.vaccinationbooking.bean.BookingUser;
import com.vaccination.vaccinationbooking.service.BookingUserService;


@Configuration
@EnableMethodSecurity
public class SystemConfig {
	@Autowired 
	private EncoderConfig encoderConfig;
	
	@Autowired
	private BookingUserService service;
	
	@Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
	  return configuration.getAuthenticationManager();
    }
	
	@Bean
	SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
		http.csrf().disable().authorizeHttpRequests((authorize) ->
        authorize.requestMatchers(HttpMethod.GET, "/vbs/**").permitAll()
               .requestMatchers("/vbs/**").permitAll()
               .anyRequest().authenticated()
);

	      return http.build();
	}
	
	
	
	
	

}

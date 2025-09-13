package tn.pfe.model;



import java.util.Date;
import org.springframework.data.annotation.Id;

import org.springframework.data.mongodb.core.mapping.Document;
@Document(collection = "Notifications")

public class Notification {
@Id
	private String id;
    private String description;
    private Date date;
    
    
    // Getters and Setters

	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public Date getDate() {
		return date;
	}
	public void setDate(Date date) {
		this.date = date;
	}


}


package com.example.chronIX.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "posts")
public class Post {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String summary;

    @Column(columnDefinition = "TEXT")
    private String content;

    @ElementCollection
    private List<String> imageUrls;

    private String createdBy;  

    private LocalDateTime createdAt = LocalDateTime.now();

    private int likeCount = 0;
    private int commentCount = 0;

    private boolean published = true;

    public Post() {}

    public Post(String title, String summary, String content, List<String> imageUrls, String createdBy) {
        this.title = title;
        this.summary = summary;
        this.content = content;
        this.imageUrls = imageUrls;
        this.createdBy = createdBy;
    }


    public Long getId() { 
    	return id; 
    	}

    public void setId(Long id) { 
    	this.id = id; 
    	}

    public String getTitle() { 
    	return title; 
    	}

    public void setTitle(String title) { 
    	this.title = title; 
    	}

    public String getSummary() { 
    	return summary; 
    	}

    public void setSummary(String summary) { 
    	this.summary = summary; 
    	}

    public String getContent() { 
    	return content; 
    	}

    public void setContent(String content) { 
    	this.content = content; 
    	}

    public List<String> getImageUrls() { 
    	return imageUrls; 
    	}

    public void setImageUrls(List<String> imageUrls) { 
    	this.imageUrls = imageUrls; 
    	}

    public String getCreatedBy() { 
    	return createdBy; 
    	}

    public void setCreatedBy(String createdBy) { 
    	this.createdBy = createdBy; 
    	}

    public LocalDateTime getCreatedAt() { 
    	return createdAt; 
    	}

    public void setCreatedAt(LocalDateTime createdAt) { 
    	this.createdAt = createdAt; 
    	}

    public int getLikeCount() { 
    	return likeCount; 
    	}

    public void setLikeCount(int likeCount) { 
    	this.likeCount = likeCount; 
    	}

    public int getCommentCount() { 
    	return commentCount; 
    	}

    public void setCommentCount(int commentCount) { 
    	this.commentCount = commentCount; 
    	}

    public boolean isPublished() { 
    	return published; 
    	}

    public void setPublished(boolean published) { 
    	this.published = published; 
    	}
}

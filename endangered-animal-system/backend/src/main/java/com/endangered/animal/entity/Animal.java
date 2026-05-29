package com.endangered.animal.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class Animal {
    private Long animalId;
    private String name;
    private String scientificName;
    private String characteristics;
    private String evolutionHistory;
    private String endangeredLevel;
    private String habitat;
    private String imageUrl;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}

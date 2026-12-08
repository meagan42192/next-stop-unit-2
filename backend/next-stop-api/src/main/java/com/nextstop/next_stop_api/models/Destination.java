package com.nextstop.next_stop_api.models;

import jakarta.persistence.*;

import java.util.Objects;

@Entity
public class Destination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String location;
    private String country;
    private double tripTotal;
    private int lengthOfStayDays;
    private String timeZone;
    private String bestTimeToVisit;
    @Column(length = 2000)
    private String about;
    private String image;
    private String image2;
    private String image3;
    private String image4;
    private String image5;
    private String image6;
    private String image7;
    private String airline;
    private double flightCost;
    private String hotelName;
    private double hotelCost;

    public Destination(){
    }

    public Destination(String location, String country, double tripTotal, int lengthOfStayDays, String timeZone, String bestTimeToVisit, String about, String image, String image2, String image3, String image4, String image5, String image6, String image7, String airline, double flightCost, String hotelName, double hotelCost) {
        this.location = location;
        this.country = country;
        this.tripTotal = tripTotal;
        this.lengthOfStayDays = lengthOfStayDays;
        this.timeZone = timeZone;
        this.bestTimeToVisit = bestTimeToVisit;
        this.about = about;
        this.image = image;
        this.image2 = image2;
        this.image3 = image3;
        this.image4 = image4;
        this.image5 = image5;
        this.image6 = image6;
        this.image7 = image7;
        this.airline = airline;
        this.flightCost = flightCost;
        this.hotelName = hotelName;
        this.hotelCost = hotelCost;
    }

    public Long getId(){
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public double getTripTotal() {
        return tripTotal;
    }

    public void setTripTotal(double tripTotal) {
        this.tripTotal = tripTotal;
    }

    public int getLengthOfStayDays() {
        return lengthOfStayDays;
    }

    public void setLengthOfStayDays(int lengthOfStayDays) {
        this.lengthOfStayDays = lengthOfStayDays;
    }

    public String getTimeZone() {
        return timeZone;
    }

    public void setTimeZone(String timeZone) {
        this.timeZone = timeZone;
    }

    public String getBestTimeToVisit() {
        return bestTimeToVisit;
    }

    public void setBestTimeToVisit(String bestTimeToVisit) {
        this.bestTimeToVisit = bestTimeToVisit;
    }

    public String getAbout() {
        return about;
    }

    public void setAbout(String about) {
        this.about = about;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public String getImage2() {
        return image2;
    }

    public void setImage2(String image2) {
        this.image2 = image2;
    }

    public String getImage3() {
        return image3;
    }

    public void setImage3(String image3) {
        this.image3 = image3;
    }

    public String getImage4() {
        return image4;
    }

    public void setImage4(String image4) {
        this.image4 = image4;
    }

    public String getImage5() {
        return image5;
    }

    public void setImage5(String image5) {
        this.image5 = image5;
    }

    public String getImage6() {
        return image6;
    }

    public void setImage6(String image6) {
        this.image6 = image6;
    }

    public String getImage7() {
        return image7;
    }

    public void setImage7(String image7) {
        this.image7 = image7;
    }

    public String getAirline() {
        return airline;
    }

    public void setAirline(String airline) {
        this.airline = airline;
    }

    public double getFlightCost() {
        return flightCost;
    }

    public void setFlightCost(double flightCost) {
        this.flightCost = flightCost;
    }

    public String getHotelName() {
        return hotelName;
    }

    public void setHotelName(String hotelName) {
        this.hotelName = hotelName;
    }

    public double getHotelCost() {
        return hotelCost;
    }

    public void setHotelCost(double hotelCost) {
        this.hotelCost = hotelCost;
    }

    @Override
    public String toString() {
        return "Destination{" +
                "id=" + id +
                ", location='" + location + '\'' +
                ", country='" + country + '\'' +
                ", tripTotal=" + tripTotal +
                ", lengthOfStayDays=" + lengthOfStayDays +
                ", timeZone='" + timeZone + '\'' +
                ", bestTimeToVisit='" + bestTimeToVisit + '\'' +
                ", about='" + about + '\'' +
                ", image='" + image + '\'' +
                ", image2='" + image2 + '\'' +
                ", image3='" + image3 + '\'' +
                ", image4='" + image4 + '\'' +
                ", image5='" + image5 + '\'' +
                ", image6='" + image6 + '\'' +
                ", image7='" + image7 + '\'' +
                ", airline='" + airline + '\'' +
                ", flightCost='" + flightCost + '\'' +
                ", hotelName='" + hotelName + '\'' +
                ", hotelCost=" + hotelCost +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        Destination that = (Destination) o;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(id);
    }
}

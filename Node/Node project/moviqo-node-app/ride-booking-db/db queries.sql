CREATE DATABASE moviqo_db;
USE moviqo_db;


CREATE TABLE drivers (
    driver_id INT AUTO_INCREMENT PRIMARY KEY,
    driver_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) UNIQUE NOT NULL,
    vehicle_type VARCHAR(50),
    license_number VARCHAR(50) UNIQUE,
    experience_years INT,
    rating DECIMAL(2,1),
    city VARCHAR(50),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO drivers
(
driver_name,
email,
phone,
vehicle_type,
license_number,
experience_years,
rating,
city
)
VALUES
(
'Rajesh Kumar',
'rajesh@moviqo.com',
'9876543210',
'Sedan',
'DL123456',
5,
4.8,
'Bangalore'
),
(
'Anitha Sharma',
'anitha@moviqo.com',
'9876543211',
'SUV',
'DL123457',
7,
4.9,
'Chennai'
);




/*for teaching joins*/
/*Bookings Table*/
CREATE TABLE bookings (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    passenger_name VARCHAR(100) NOT NULL,
    pickup_location VARCHAR(100) NOT NULL,
    drop_location VARCHAR(100) NOT NULL,
    fare DECIMAL(10,2),
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,


    driver_id INT,


    FOREIGN KEY (driver_id)
    REFERENCES drivers(driver_id)
);






INSERT INTO bookings
(passenger_name,pickup_location,drop_location,fare,driver_id)
VALUES
('John','Airport','T Nagar',450,1),
('David','OMR','Velachery',350,1),
('Priya','Tambaram','Guindy',250,2);




SELECT
    b.booking_id,
    b.passenger_name,
    b.pickup_location,
    b.drop_location,
    b.fare,
    d.driver_name,
    d.vehicle_type,
    d.rating
FROM bookings b
INNER JOIN drivers d
ON b.driver_id = d.driver_id;


/*left join* - All records from the left table are retained.*/
SELECT
    d.driver_id,
    d.driver_name,
    b.booking_id,
    b.passenger_name
FROM drivers d
LEFT JOIN bookings b
ON d.driver_id = b.driver_id;






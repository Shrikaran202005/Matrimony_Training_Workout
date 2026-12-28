CREATE DATABASE moviqo_rental_db;
USE moviqo_rental_db;
CREATE TABLE rental_equipment
(
    equipment_id INT PRIMARY KEY AUTO_INCREMENT,

    equipment_name VARCHAR(100) NOT NULL,

    category VARCHAR(50) NOT NULL,

    daily_rental_cost DECIMAL(10,2) NOT NULL,

    availability_status VARCHAR(20) NOT NULL
    custid 
);

INSERT INTO rental_equipment
(
    equipment_name,
    category,
    daily_rental_cost,
    availability_status
)
VALUES
(
    'Canon DSLR Camera',
    'Camera',
    1500,
    'Available'
),
(
    'Sony Projector',
    'Projector',
    2000,
    'Available'
),
(
    'JBL Speaker',
    'Audio',
    1000,
    'Rented'
);
SELECT * FROM rental_equipment;


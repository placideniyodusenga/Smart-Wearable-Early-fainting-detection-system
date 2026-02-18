# Smart-Wearable-Early-fainting-detection-system
This a device that detects if student is going to faint then give warning to the student or school nurse for first aid

.Project Title

Smart Wearable Early Fainting Detection System for Students in Rwanda

Project Description

The Smart Wearable Early Fainting Detection System is a health-monitoring device designed to detect early warning signs of fainting (syncope) among students in Rwandan schools.

In many schools in Rwanda, students sometimes faint due to:

Hunger and malnutrition

Dehydration

Fatigue

Anemia

Stress and health conditions

Often, there is no early warning system, and students collapse suddenly, which can cause injuries and panic in classrooms.

This project proposes a low-cost wearable device (wristband form) that continuously monitors vital signs such as:

Heart rate

Blood oxygen level (SpO₂)

Body temperature

Sudden body movement

Using programmed health thresholds, the system detects abnormal patterns that indicate a possible fainting episode. When risk is detected, the device:

Alerts the student through vibration/buzzer

Sends a warning to the teacher’s phone via Bluetooth

Logs the health data for school medical follow-up

The system is affordable, portable, and designed specifically for use in rural and urban schools in Rwanda.

General Objective

To design and implement a low-cost wearable health monitoring system that detects early signs of fainting in students and provides timely alerts to prevent injuries and improve school health safety.

 Specific Objectives

To monitor students’ vital signs (heart rate, SpO₂, temperature, and motion) in real time.

To develop an algorithm that analyzes vital sign abnormalities and predicts possible fainting episodes before collapse occurs.

To create an alert mechanism that notifies students and teachers immediately when danger is detected.

To reduce injuries and emergency incidents caused by sudden fainting in classrooms.

To improve early detection of hidden health conditions such as anemia, dehydration, or abnormal heart activity.

To design a low-cost and energy-efficient wearable suitable for use in public secondary schools in Rwanda.

To contribute to improving student health safety in line with Rwanda’s education and digital innovation goals.

 Problem Statement

Despite improvements in school health programs, there is currently no wearable or automated early-warning system in Rwandan schools that detects fainting risks among students. Sudden collapse can lead to injuries, delayed medical response, and fear among students. A preventive monitoring solution is needed to enhance school safety.

 Expected Impact

Improved student safety

Reduced classroom medical emergencies

Increased health awareness among students

Support for school nurses and teachers

Contribution to smart-school innovation in Rwanda

Components:
Microcontroller

ESP32 – collects data, runs program, sends alerts via Bluetooth

Sensors

MAX30102 – heart rate & SpO₂

MLX90614 – body temperature

MPU6050 – motion & fall detection

Alert Devices

Buzzer – sound alert

LED / Vibration motor – visual & silent alert

Power

Rechargeable Li-ion battery + holder

Wearable Setup

Wrist strap / small enclosure – holds all components comfortably

Communication

Bluetooth – sends alert to teacher/guardian phone

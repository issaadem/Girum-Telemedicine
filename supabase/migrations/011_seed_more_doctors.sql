update profiles set full_name = 'Dr. Hanna Girma', role = 'doctor'
where id = (select id from auth.users where email = 'dr.hanna@ethiohospital.com.et');
update profiles set full_name = 'Dr. Ahmed Nur', role = 'doctor'
where id = (select id from auth.users where email = 'dr.ahmed@ethiohospital.com.et');
update profiles set full_name = 'Dr. Meron Alemu', role = 'doctor'
where id = (select id from auth.users where email = 'dr.meron@ethiohospital.com.et');
update profiles set full_name = 'Dr. Yusuf Ibrahim', role = 'doctor'
where id = (select id from auth.users where email = 'dr.yusuf@ethiohospital.com.et');
update profiles set full_name = 'Dr. Selam Worku', role = 'doctor'
where id = (select id from auth.users where email = 'dr.selam@ethiohospital.com.et');
update profiles set full_name = 'Dr. Fatuma Aliyi', role = 'doctor'
where id = (select id from auth.users where email = 'dr.fatuma@ethiohospital.com.et');
update profiles set full_name = 'Dr. Kedir Mohammed', role = 'doctor'
where id = (select id from auth.users where email = 'dr.kedir@ethiohospital.com.et');

insert into doctors (id, specialty_id, bio)
select p.id, (select id from specialties where name = 'Neurology'), 'Specialist in neurological disorders at Ethio Hospital.'
from profiles p join auth.users u on u.id = p.id where u.email = 'dr.hanna@ethiohospital.com.et';

insert into doctors (id, specialty_id, bio)
select p.id, (select id from specialties where name = 'Pediatrics'), 'Dedicated pediatrician caring for children at Ethio Hospital.'
from profiles p join auth.users u on u.id = p.id where u.email = 'dr.ahmed@ethiohospital.com.et';

insert into doctors (id, specialty_id, bio)
select p.id, (select id from specialties where name = 'Dermatology'), 'Skin health specialist at Ethio Hospital.'
from profiles p join auth.users u on u.id = p.id where u.email = 'dr.meron@ethiohospital.com.et';

insert into doctors (id, specialty_id, bio)
select p.id, (select id from specialties where name = 'Orthopedics'), 'Bone and joint specialist at Ethio Hospital.'
from profiles p join auth.users u on u.id = p.id where u.email = 'dr.yusuf@ethiohospital.com.et';

insert into doctors (id, specialty_id, bio)
select p.id, (select id from specialties where name = 'Gynecology & Obstetrics'), 'Women''s health and maternity specialist at Ethio Hospital.'
from profiles p join auth.users u on u.id = p.id where u.email = 'dr.selam@ethiohospital.com.et';

insert into doctors (id, specialty_id, bio)
select p.id, (select id from specialties where name = 'Oncology'), 'Cancer care specialist at Ethio Hospital.'
from profiles p join auth.users u on u.id = p.id where u.email = 'dr.fatuma@ethiohospital.com.et';

insert into doctors (id, specialty_id, bio)
select p.id, (select id from specialties where name = 'Psychiatry'), 'Mental health specialist at Ethio Hospital.'
from profiles p join auth.users u on u.id = p.id where u.email = 'dr.kedir@ethiohospital.com.et';
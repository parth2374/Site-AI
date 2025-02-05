'use client'

import React, { useState } from 'react';
import '../../../components/custom/ContactStyle.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { toast } from 'sonner';
import LandingNavBar from '@/components/LandingPage/LandingNavbar';

const Contact = () => {

	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '',
		message: ''
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({ ...formData, [name]: value });
	};

	const handleFocus = (e) => {
		e.target.parentNode.classList.add('focus');
	};

	const handleBlur = (e) => {
		if (e.target.value === '') {
			e.target.parentNode.classList.remove('focus');
		}
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		const formData = new FormData(event.target);

		formData.append("access_key", "20441b4e-d035-4a4a-808a-092c7a481dcb");

		const object = Object.fromEntries(formData);
		const json = JSON.stringify(object);

		const res = await fetch("https://api.web3forms.com/submit", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			},
			body: json
		}).then((res) => res.json());

		if (res.success) {
			console.log("Success", res);
		}

		toast('Form Submitted!')
	};

	return (
		<div className="flex flex-col w-full">
		<LandingNavBar />
		<div className='w-full overflow-hidden bg-[#fafafa] flex items-center justify-center'>
			<div className="containerContact">
				<span className="big-circle-contact"></span>
				<img src="/images/shape.png" className="squareContact" alt="" />
				<div className="formContact">
					<div className="contact-info">
						<h3 className="titleContact">Let's get in touch</h3>
						<p className="textContact">
							Have questions or want to collaborate? We’d love to hear from you! Fill out the form below, and we’ll get back to you as soon as possible.
						</p>

						<div className="info">
							<div className="informationContact">
								<img src="/images/location.png" className="iconContact" alt="" />
								<p>Jaipur</p>
							</div>
							<div className="informationContact">
								<img src="/images/email.png" className="iconContact" alt="" />
								<p>parthbansal2374@gmail.com</p>
							</div>
							<div className="informationContact">
								<img src="/images/phone.png" className="iconContact" alt="" />
								<p>+91 7742227140</p>
							</div>
						</div>

						<div className="social-media-contact">
							<p>Connect with us :</p>
							<div className="social-icons-contact">
								<a href="https://www.facebook.com/profile.php?id=100018411705957" className='flex justify-center items-center'>
									<FaFacebookF />
								</a>
								<a href="https://x.com/Parth__Bansal" className='flex justify-center items-center'>
									<FaTwitter />
								</a>
								<a href="https://www.instagram.com/parth._.2374/" className='flex justify-center items-center'>
									<FaInstagram />
								</a>
								<a href="https://www.linkedin.com/in/parth-bansal-240862251/" className='flex justify-center items-center'>
									<FaLinkedinIn />
								</a>
							</div>
						</div>
					</div>

					<div className="contact-form">
						<span className="circleContact oneContact"></span>
						<span className="circleContact twoContact"></span>

						<form onSubmit={handleSubmit} className='formCont' action="index.html" autoComplete="off">
							<h3 className="titleContact">Contact us</h3>
							<div className="input-container-contact">
								<input type="text" name="name" onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} className="inputContact" />
								<label htmlFor="">Username</label>
								<span>Username</span>
							</div>
							<div className="input-container-contact">
								<input type="email" name="email" onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} className="inputContact" />
								<label htmlFor="">Email</label>
								<span>Email</span>
							</div>
							<div className="input-container-contact">
								<input type="tel" name="phone" onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} className="inputContact" />
								<label htmlFor="">Phone</label>
								<span>Phone</span>
							</div>
							<div className="input-container-contact textarea">
								<textarea name="message" onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} className="inputContact"></textarea>
								<label htmlFor="">Message</label>
								<span>Message</span>
							</div>
							<input type="submit" value="Send" className="btnContact" />
						</form>
					</div>
				</div>
			</div>
		</div>
		</div>
	)
}

export default Contact

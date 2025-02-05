'use client'

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { gsap } from "gsap";
import "../../../components/custom/AboutStyle.css";
import LandingNavBar from "@/components/LandingPage/LandingNavbar";

const About = () => {

	const containerRef = useRef(null);
	const [bee, setBee] = useState(null);
	const mixerRef = useRef(null);

	useEffect(() => {
		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(
			10,
			window.innerWidth / window.innerHeight,
			0.1,
			1000
		);
		camera.position.z = 13;

		const renderer = new THREE.WebGLRenderer({ alpha: true });
		renderer.setSize(window.innerWidth, window.innerHeight);
		containerRef?.current?.appendChild(renderer.domElement);

		// Lighting
		const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
		scene.add(ambientLight);

		const topLight = new THREE.DirectionalLight(0xffffff, 1);
		topLight.position.set(500, 500, 500);
		scene.add(topLight);

		const loader = new GLTFLoader();
		loader.load("/demon_bee_full_texture.glb", (gltf) => {
			const beeModel = gltf.scene;
			scene.add(beeModel);
			setBee(beeModel);

			mixerRef.current = new THREE.AnimationMixer(beeModel);
			mixerRef.current.clipAction(gltf.animations[0]).play();
		});

		const animate = () => {
			requestAnimationFrame(animate);
			if (mixerRef.current) mixerRef.current.update(0.02);
			renderer.render(scene, camera);
		};
		animate();

		const handleResize = () => {
			renderer.setSize(window.innerWidth, window.innerHeight);
			camera.aspect = window.innerWidth / window.innerHeight;
			camera.updateProjectionMatrix();
		};
		window.addEventListener("resize", handleResize);
		return () => {
			window.removeEventListener("resize", handleResize);
			containerRef?.current?.removeChild(renderer.domElement);
		};
	}, []);

	useEffect(() => {
		if (!bee) return;
		const arrPositionModel = [
			{ id: "bannerBody", position: { x: 0, y: -1, z: 0 }, rotation: { x: 0, y: 1.5, z: 0 } },
			{ id: "introBody", position: { x: 1, y: -1, z: -5 }, rotation: { x: 0.5, y: -0.5, z: 0 } },
			{ id: "descriptionBody", position: { x: -1, y: -1, z: -5 }, rotation: { x: 0, y: 0.5, z: 0 } },
			{ id: "contactBody", position: { x: 0.8, y: -1, z: 0 }, rotation: { x: 0.3, y: -0.5, z: 0 } },
		];

		const modelMove = () => {
			const sections = document.querySelectorAll(".sectionBody");
			let currentSection;
			sections.forEach((section) => {
				const rect = section.getBoundingClientRect();
				if (rect.top <= window.innerHeight / 3) {
					currentSection = section.id;
				}
			});

			let positionActive = arrPositionModel.findIndex((val) => val.id === currentSection);
			if (positionActive >= 0) {
				let newCoordinates = arrPositionModel[positionActive];
				gsap.to(bee.position, { ...newCoordinates.position, duration: 3, ease: "power1.out" });
				gsap.to(bee.rotation, { ...newCoordinates.rotation, duration: 3, ease: "power1.out" });
			}
		};
		window.addEventListener("scroll", modelMove);
		return () => window.removeEventListener("scroll", modelMove);
	}, [bee]);

	return (
		<div className="w-full overflow-hidden">
			<LandingNavBar />
			<div className="w-full aboutBody">
				<div id="container3D" ref={containerRef}></div>
				<div className="sectionBody" id="bannerBody">
					<div className="content-fit-body">
						<div className="titleBody" data-before="WEBSITEDESIGN">ABOUT US</div>
					</div>
					<img src="/img/flower.png" className="decorateBody" alt="" style={{ width: "50vw", bottom: 0, right: 0 }} />
					<img src="/img/leaf.png" className="decorateBody" alt="" style={{ width: '30vw', bottom: 0, left: 0 }} />
				</div>
				<div className="sectionBody" id="introBody">
					<div className="content-fit-body">
						<div className="numberBody">01</div>
						<div className="des">
							<div className="titleBody">Empowering Web Creation</div>
							<p>At site.ai, we simplify website development by enabling users to generate full-stack websites effortlessly. Our platform blends intuitive design with powerful AI-driven tools, ensuring real-time previews and seamless customization. Whether you're a beginner or an expert, we make building websites faster, smarter, and more accessible. 🚀</p>
						</div>
					</div>
				</div>
				<div className="sectionBody" id="descriptionBody">
					<div className="content-fit-body">
						<div className="numberBody">02</div>
						<div className="des">
							<div className="titleBody">PARTH BANSAL</div>
							<p>Building site.ai has been an incredible journey filled with challenges, learning, and innovation. 🛠️ As the creator, I aimed to simplify website development, making it accessible to everyone. 🌍 From designing an intuitive UI 🎨 to integrating real-time full-stack previews 💻, every step required deep problem-solving and technical refinement. I encountered hurdles in optimizing performance ⚡, ensuring a seamless user experience 🎯, and implementing AI-driven features 🤖, but overcoming them made the process even more rewarding. This project has strengthened my skills in web development 🏗️ and reinforced my passion for creating impactful digital solutions. 🚀 Seeing site.ai come to life has been truly fulfilling!</p>
						</div>
					</div>
					<img src="/img/leaf1.png" className="decorateBody" alt="" style={{ width: '70vw', bottom: 0, right: 0, zIndex: 101 }} />
				</div>
				<div className="sectionBody" id="contactBody">
					<div className="content-fit-body">
						<div className="numberBody">03</div>
						<div className="des">
							<div className="titleBody">CONTACT</div>
							<table>
								<tbody>
									<tr>
										<td>Email</td>
										<td>parthbansal2374@gmail.com</td>
									</tr>
									<tr>
										<td>Phone</td>
										<td>+91 7742227140</td>
									</tr>
									<tr>
										<td>Website</td>
										<td>3d-pb.vercel.app</td>
									</tr>
									<tr>
										<td>Youtube</td>
										<td>@vellagame</td>
									</tr>
								</tbody>
							</table>
							<div className="signBody">Parth</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default About

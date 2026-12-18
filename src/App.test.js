import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("renders Muhammad Ahad's portfolio sections and supplied projects", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { level: 1, name: /muhammad ahad/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Tools I’m learning and using." })
  ).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Things I’ve worked on." })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "BiteKart" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "University Management Portal" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Hybrid Spell Checker" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Hotel Management System" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Parking Allocation System" })).toBeInTheDocument();
  expect(screen.getByText("CS403: Introduction to Modern Database Systems")).toBeInTheDocument();
});

test("creates a validated, prefilled email link from the contact form", () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText("Your name"), {
    target: { value: "A Recruiter" },
  });
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "recruiter@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Message"), {
    target: { value: "Let's discuss an internship." },
  });
  fireEvent.submit(screen.getByRole("form", { name: "Contact form" }));

  expect(
    screen.getByRole("link", { name: /open in your email app/i })
  ).toHaveAttribute(
    "href",
    expect.stringContaining("mailto:muhammadahadhere07@gmail.com")
  );
  expect(screen.getByLabelText("Your name")).toBeRequired();
  expect(screen.getByLabelText("Email address")).toHaveAttribute("type", "email");
});

test("opens and closes the mobile navigation after selecting a section", () => {
  render(<App />);
  const menuButton = screen.getByRole("button", { name: "Open navigation menu" });

  fireEvent.click(menuButton);
  expect(menuButton).toHaveAttribute("aria-expanded", "true");

  fireEvent.click(screen.getByRole("link", { name: "Projects", exact: true }));
  expect(menuButton).toHaveAttribute("aria-expanded", "false");
});

import Image from "next/image";
import Link from "next/link";

import MainHeaderBackground from "../main-header-background/main-header-background";
import classes from "./main-header.module.css";
import { NavLink } from "./nav-link";

export default function MainHeader() {
  return (
    <>
      <MainHeaderBackground />

      <header className={classes.header}>
        <Link className={classes.logo} href={"/"}>
          <Image
            src={"/icon.png"}
            alt="A plate with food on it"
            priority
            width={500}
            height={500}
            style={{
              width: "5rem",
              height: "5rem",
              objectFit: "contain",
              filter: "drop-shadow(0 0 0.75rem rgba(0, 0, 0, 0.5))",
            }}
          />
          NextLevel Food
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
              <NavLink href={"/meals"}>Browse Meals</NavLink>
            </li>
            <li>
              <NavLink href={"/community"}>Foodies Community</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

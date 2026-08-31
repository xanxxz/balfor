import type { ReactNode } from "react";

import styles from "./Container.module.css";

type ContainerProps = Readonly<{
  children: ReactNode;
}>;

export function Container({ children }: ContainerProps) {
  return <div className={styles.container}>{children}</div>;
}

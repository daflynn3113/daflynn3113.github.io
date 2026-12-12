
import React, {type ReactNode} from 'react';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

export default function Home(): ReactNode {
  
  return (
    <Layout
      title="Technical Writer & Documentation Specialist"
      description="David A. Flynn — technical writer and software documentation specialist with more than 16 years of professional experience.">
      <header className={styles.heroBanner}>
        <div className="container">
          <h1 className={styles.heroTitle}>
            Technical Writer &amp; Documentation Specialist
          </h1>
          <p className={styles.heroDescription}>
            More than 16 years of professional experience creating clear,
            structured documentation for software and hardware products.
          </p>
        </div>
      </header>
<p>&nbsp;</p>
      <main>
        <HomepageFeatures />

        <section className={`container ${styles.aboutSection}`}>
          <h2>About</h2>

          <p>
            My professional experience spans Windows and macOS applications,
            enterprise software, hardware documentation, and collaboration
            with software development teams. I have also contributed to
            documentation processes, requirements artefacts, and software
            quality initiatives.
          </p>

          <p>
            Alongside my professional documentation work, my portfolio
            explores API documentation, Docs-as-Code practices, and
            AI documentation engineering through independent projects
            and practical experiments.
          </p>
        </section>

        <section className={`container ${styles.closingSection}`}>
          <p>&nbsp;</p>
          <h2>Making complex things easier to understand.</h2>
          
          <p>
            Good documentation connects people with the products,
            systems, and ideas they need to understand. I bring together
            extensive technical-writing experience and an interest in
            the evolving practices of documentation engineering.
          </p>
          <p>&nbsp;</p>
        </section>
      </main>
    </Layout>
  );
}

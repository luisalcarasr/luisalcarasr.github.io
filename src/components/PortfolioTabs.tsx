import type { ReactNode } from "react";
import { Tabs } from "@heroui/react";

interface EntryProps {
  title: ReactNode;
  date?: string;
  subtitle: ReactNode;
}

function Entry({ title, date, subtitle }: EntryProps) {
  return (
    <li className="entry">
      <div className="entry-header">
        <span className="entry-title">{title}</span>
        {date && <span className="entry-date">{date}</span>}
      </div>
      <span className="entry-sub">{subtitle}</span>
    </li>
  );
}

export default function PortfolioTabs() {
  return (
    <Tabs defaultSelectedKey="education" variant="secondary" className="portfolio-tabs">
      <Tabs.ListContainer>
        <Tabs.List aria-label="Portfolio sections">
          <Tabs.Tab id="education">
            Education
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab id="jobs">
            Experience
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab id="blog">
            Writing
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab id="hobbies">
            Interests
            <Tabs.Indicator />
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>

      <Tabs.Panel id="education" className="portfolio-tab-panel">
        <ul className="entry-list">
          <Entry
            title="B.E. in Strategic Information Systems"
            date="2014 – 2019"
            subtitle={<a href="https://upa.edu.mx/" target="_blank" rel="noopener">Polytechnic University of Aguascalientes</a>}
          />
          <Entry
            title="Technical Degree in Informatics"
            date="2011 – 2014"
            subtitle={<a href="https://cecytejalisco.edu.mx/" target="_blank" rel="noopener">College of Scientific and Technological Studies</a>}
          />
          <Entry
            title="Technical Degree in Programming Analyst"
            date="2009 – 2011"
            subtitle="Institute of Computing and Systems of Aguascalientes"
          />
        </ul>
      </Tabs.Panel>

      <Tabs.Panel id="jobs" className="portfolio-tab-panel">
        <ul className="entry-list">
          <Entry
            title={<a href="https://www.f5.com/" target="_blank" rel="noopener">F5</a>}
            date="Jul 2024 – Present"
            subtitle="Software Engineer · Aguascalientes, Mexico"
          />
          <Entry
            title={<a href="https://www.improving.com/" target="_blank" rel="noopener">Improving</a>}
            date="May 2021 – Jul 2024"
            subtitle="Software Engineer · Aguascalientes, Mexico"
          />
          <Entry
            title={<a href="https://www.softtek.com/" target="_blank" rel="noopener">Softtek</a>}
            date="Jan 2019 – May 2021"
            subtitle="Software Engineer · Aguascalientes, Mexico"
          />
          <Entry
            title={<a href="https://cceo.com.mx/" target="_blank" rel="noopener">CCEO - Software Development</a>}
            date="Aug 2017 – Jan 2019"
            subtitle="Software Engineer · Aguascalientes, Mexico"
          />
          <Entry
            title={<a href="https://www.jmromo.com/" target="_blank" rel="noopener">J.M. Romo</a>}
            date="Jan 2014 – Jun 2014"
            subtitle="IT Support Technician · Aguascalientes, Mexico"
          />
        </ul>
      </Tabs.Panel>

      <Tabs.Panel id="blog" className="portfolio-tab-panel">
        <ul className="entry-list">
          <Entry
            title={
              <a
                href="https://luisalcarasr.github.io/blog/2026/11/25/map-copilot-key-to-angle-brackets-on-hp-victus-15/"
              >
                Map the Copilot Key to &lt; and &gt; on an HP Victus 15
              </a>
            }
            date="Nov 25, 2026"
            subtitle="Remap the Copilot key on an HP Victus 15 to type angle brackets in GNOME on Wayland using keyd."
          />
          <Entry
            title={
              <a href="https://luisalcarasr.github.io/blog/2025/09/30/publish-python-packages-to-artifact-registry/">
                Publish Python Packages to Artifact Registry
              </a>
            }
            date="Sep 30, 2025"
            subtitle="A practical guide to packaging Python projects with Poetry and publishing them to Google Cloud Artifact Registry."
          />
        </ul>
        <p className="writing-more">
          <a href="https://luisalcarasr.github.io/blog/">Browse all posts <span aria-hidden="true">↗</span></a>
        </p>
      </Tabs.Panel>

      <Tabs.Panel id="hobbies" className="portfolio-tab-panel">
        <ul className="entry-list">
          <Entry title="Linux" subtitle="Arch user. Keeps the desktop minimal." />
          <Entry title="Anime & J-POP" subtitle="Listens to J-POP while writing code." />
          <Entry title="Open Source" subtitle="Contributes to personal and community projects on GitHub." />
        </ul>
      </Tabs.Panel>
    </Tabs>
  );
}

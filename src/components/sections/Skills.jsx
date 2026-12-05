import { Section } from '../ui';
import { skillsData } from '../../data';

export default function Skills() {
  return (
    <Section id="skills" title="Tools of the trade" subtitle="A working set of languages and technologies I’ve used across web, mobile, and backend projects.">
      <div className="skill-groups">
        {skillsData.categories.map((category) => (
          <div className="skill-group" key={category.name}>
            <h3>{category.name}</h3>
            <p>{category.skills.map((skill) => skill.name).join(' · ')}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

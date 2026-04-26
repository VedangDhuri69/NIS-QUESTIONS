const fs = require('fs');

let content = fs.readFileSync('src/pages/units/Unit4Content.jsx', 'utf8');

// Replace imports
content = content.replace(
`import {
  UnitContainer,
  UnitHeader,
  SectionTitle,
  QuestionCard,
  Definition,
  Grid,
  Card,
  Steps,
  Step,
  Table,
  Note,
  BulletList,
  Bullet,
  TextGroup
} from '../../components/unit/UnitPrimitives';`,
`import {
  SectionLabel,
  QuestionCard,
  Label,
  BodyText,
  Grid,
  Card,
  Step,
  Bullet,
  Note,
  Table,
} from "../../components/unit/UnitPrimitives.jsx";`
);

content = content.replace(/<UnitContainer>/g, '<div>');
content = content.replace(/<\/UnitContainer>/g, '</div>');

// Remove UnitHeader
content = content.replace(/<UnitHeader[\s\S]*?\/>/, '');

content = content.replace(/<SectionTitle>/g, '<SectionLabel>');
content = content.replace(/<\/SectionTitle>/g, '</SectionLabel>');

// Fix Definition
content = content.replace(/<Definition title="([^"]+)">\s*([\s\S]*?)\s*<\/Definition>/g, '<Label>$1</Label>\n        <BodyText>\n          $2\n        </BodyText>');
content = content.replace(/<Definition title="([^"]+)"\s*\/>/g, '<Label>$1</Label>');

content = content.replace(/<Steps>/g, '');
content = content.replace(/<\/Steps>/g, '');

content = content.replace(/<BulletList>/g, '');
content = content.replace(/<\/BulletList>/g, '');

content = content.replace(/<TextGroup>/g, '<BodyText>');
content = content.replace(/<\/TextGroup>/g, '</BodyText>');

content = content.replace(/columns={(\d+)}/g, 'cols={$1}');

// Fix QuestionCard props
content = content.replace(/number="(NQ|Q)(\d+)"/g, 'badge="$1$2"');
content = content.replace(/marks={2}/g, 'marks="2 marks" marksVariant="m2"');
content = content.replace(/marks={4}/g, 'marks="4 marks" marksVariant="m4"');
content = content.replace(/marks={6}/g, 'marks="6 marks" marksVariant="m6"');
content = content.replace(/badgeVariant="green"/g, 'badgeVariant="rep"');
content = content.replace(/badgeVariant="amber"/g, 'badgeVariant="new"');

fs.writeFileSync('src/pages/units/Unit4Content.jsx', content);
console.log('Done refactoring Unit4Content.jsx');

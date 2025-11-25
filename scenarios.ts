import { Scenario } from '../types';

export const scenarios: Scenario[] = [
  {
    id: 'performance-review',
    title: 'Difficult Performance Review',
    difficulty: 'Hard',
    xpReward: 150,
    description: 'Navigate a challenging conversation with an underperforming team member.',
    character: {
      name: 'Alex Chen',
      role: 'Junior Developer',
    },
  },
  {
    id: 'resource-negotiation',
    title: 'Resource Negotiation',
    difficulty: 'Medium',
    xpReward: 100,
    description: 'Negotiate for additional resources with a tight-budget manager.',
    character: {
      name: 'Sarah Johnson',
      role: 'Project Manager',
    },
  },
  {
    id: 'team-conflict',
    title: 'Conflict with Team Member',
    difficulty: 'Medium',
    xpReward: 120,
    description: 'Resolve a disagreement between two team members about project direction.',
    character: {
      name: 'Michael Torres',
      role: 'Senior Engineer',
    },
  },
];

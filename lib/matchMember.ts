import membersData from '@/data/members.json';

export interface Member {
  id: string;
  name: string;
  joke: string;
  image?: string;
}

export function matchMember(inputName: string): Member | null {
  const normalizedInput = inputName.trim().toLowerCase();
  
  const member = membersData.members.find(
    (m) => m.name.toLowerCase() === normalizedInput
  );
  
  return member || null;
}

export function getAllMembers(): Member[] {
  return membersData.members;
}


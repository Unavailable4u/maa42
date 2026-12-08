import React, { useState } from 'react';
import { CareMember } from '../types';
import { X, Send, Video, Phone, CheckCircle, MessageSquare } from 'lucide-react';

interface ContactMemberModalProps {
  member: CareMember | null;
  mode: 'chat' | 'call';
  onClose: () => void;
}

export const ContactMemberModal: React.FC<ContactMemberModalProps> = ({
  member,
  mode,
  onClose,
}) => {
  if (!member) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label={member.name} className="fixed inset-0 z-50 bg-inverse-surface/45 flex items-center justify-center p-4">
      <div className="bg-surface rounded-3xl p-6 max-w-sm w-full text-sm text-on-surface">
        <h3 className="font-bold mb-2">{member.name}</h3>
        <p className="mb-4">Maa42 can’t {mode === 'call' ? 'call' : 'message'} this contact from here yet. Nothing has been sent. Please use your phone.</p>
        <button type="button" onClick={onClose} className="min-h-11 w-full rounded-full bg-primary text-on-primary font-bold">Close</button>
      </div>
    </div>
  );
};

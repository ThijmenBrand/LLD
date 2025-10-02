'use client';

import { useState } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";

import { Select, SelectItem } from "@heroui/select";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { createEvent } from "@/app/actions/events";
import type { CreateEventRequest } from "@/app/lib/types";

interface EventCreationFormProps {
    onEventCreated?: () => void;
    onCancel?: () => void;
}

const eventTypes = [
    { value: 'meeting', label: 'Meeting' },
    { value: 'milestone', label: 'Milestone' },
    { value: 'reminder', label: 'Reminder' },
    { value: 'celebration', label: 'Celebration' },
] as const;

export default function EventCreationForm({ onEventCreated, onCancel }: EventCreationFormProps) {
    const [formData, setFormData] = useState<CreateEventRequest>({
        title: '',
        description: '',
        eventDate: '',
        eventType: 'meeting'
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (field: keyof CreateEventRequest) => (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData(prev => ({
            ...prev,
            [field]: e.target.value
        }));
    };

    const handleSelectChange = (field: keyof CreateEventRequest) => (
        value: string
    ) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title || !formData.eventDate) {
            setError('Title and date are required');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            await createEvent(formData);

            // Reset form
            setFormData({
                title: '',
                description: '',
                eventDate: '',
                eventType: 'meeting'
            });

            onEventCreated?.();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create event');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <h3 className="text-xl font-semibold">Create New Event</h3>
            </CardHeader>
            <CardBody>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Event Title"
                        placeholder="Enter event title"
                        value={formData.title}
                        onChange={handleInputChange('title')}
                        isRequired
                        disabled={loading}
                    />

                    <div>
                        <label className="block text-sm font-medium mb-2">Description (optional)</label>
                        <textarea
                            className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter event description"
                            value={formData.description}
                            onChange={handleInputChange('description')}
                            disabled={loading}
                            rows={3}
                        />
                    </div>

                    <Input
                        type="datetime-local"
                        label="Event Date & Time"
                        value={formData.eventDate}
                        onChange={handleInputChange('eventDate')}
                        isRequired
                        disabled={loading}
                    />

                    <Select
                        label="Event Type"
                        placeholder="Select event type"
                        selectedKeys={[formData.eventType]}
                        onSelectionChange={(keys) => {
                            const selectedKey = Array.from(keys)[0] as string;
                            handleSelectChange('eventType')(selectedKey);
                        }}
                        disabled={loading}
                    >
                        {eventTypes.map((type) => (
                            <SelectItem key={type.value}>
                                {type.label}
                            </SelectItem>
                        ))}
                    </Select>

                    {error && (
                        <div className="text-red-500 text-sm bg-red-50 p-3 rounded-md">
                            {error}
                        </div>
                    )}

                    <div className="flex gap-2 pt-4">
                        <Button
                            type="submit"
                            color="primary"
                            isLoading={loading}
                            className="flex-1"
                        >
                            Create Event
                        </Button>
                        {onCancel && (
                            <Button
                                type="button"
                                variant="ghost"
                                onPress={onCancel}
                                disabled={loading}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </form>
            </CardBody>
        </Card>
    );
}
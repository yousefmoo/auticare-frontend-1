/**
 * Treatment Plans & Weekly Plans API
 * API functions for plan management
 */

import apiClient from './apiClient';

/**
 * Get all treatment plans
 * @param {object} params - Query parameters (childId, status, etc.)
 * @returns {Promise} List of treatment plans
 */
export const getTreatmentPlans = async (params = {}) => {
  const response = await apiClient.get('/plans/treatment', { params });
  return response.data;
};

/**
 * Get treatment plan by ID
 * @param {string} planId - Treatment plan ID
 * @returns {Promise} Treatment plan details
 */
export const getTreatmentPlanById = async (planId) => {
  const response = await apiClient.get(`/plans/treatment/${planId}`);
  return response.data;
};

/**
 * Create new treatment plan
 * @param {object} planData - Treatment plan data
 * @returns {Promise} Created treatment plan
 */
export const createTreatmentPlan = async (planData) => {
  const response = await apiClient.post('/plans/treatment', planData);
  return response.data;
};

/**
 * Update treatment plan
 * @param {string} planId - Treatment plan ID
 * @param {object} updates - Plan updates
 * @returns {Promise} Updated treatment plan
 */
export const updateTreatmentPlan = async (planId, updates) => {
  const response = await apiClient.put(`/plans/treatment/${planId}`, updates);
  return response.data;
};

/**
 * Delete treatment plan
 * @param {string} planId - Treatment plan ID
 * @returns {Promise} Response
 */
export const deleteTreatmentPlan = async (planId) => {
  const response = await apiClient.delete(`/plans/treatment/${planId}`);
  return response.data;
};

/**
 * Get weekly plan for child
 * @param {string} childId - Child ID
 * @param {string} weekStart - Week start date (YYYY-MM-DD)
 * @returns {Promise} Weekly plan with activities
 */
export const getWeeklyPlan = async (childId, weekStart) => {
  const response = await apiClient.get(`/plans/weekly/${childId}`, {
    params: { weekStart },
  });
  return response.data;
};

/**
 * Get current week plan
 * @param {string} childId - Child ID
 * @returns {Promise} Current weekly plan
 */
export const getCurrentWeekPlan = async (childId) => {
  const response = await apiClient.get(`/plans/weekly/${childId}/current`);
  return response.data;
};

/**
 * Create weekly plan activities
 * @param {string} planId - Treatment plan ID
 * @param {object} weeklyData - Weekly activities data
 * @returns {Promise} Created weekly plan
 */
export const createWeeklyPlan = async (planId, weeklyData) => {
  const response = await apiClient.post(`/plans/weekly/${planId}`, weeklyData);
  return response.data;
};

/**
 * Update activity in weekly plan
 * @param {string} activityId - Activity ID
 * @param {object} updates - Activity updates
 * @returns {Promise} Updated activity
 */
export const updateWeeklyActivity = async (activityId, updates) => {
  const response = await apiClient.put(`/plans/activities/${activityId}`, updates);
  return response.data;
};

// ==============================================
// MOCK DATA FOR DEVELOPMENT
// ==============================================

/**
 * Mock weekly plan data
 */
export const mockGetWeeklyPlan = async (childId) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return {
    id: 'week-1',
    childId,
    weekStart: '2024-01-15',
    weekEnd: '2024-01-21',
    treatmentPlanId: 'plan-1',
    activities: [
      {
        id: 'act-1',
        day: 'monday',
        title: 'Picture Card Identification',
        description: 'Show 5 picture cards and ask child to identify each one',
        therapyType: 'speech',
        duration: 15,
        difficulty: 'easy',
        goals: ['Improve vocabulary', 'Enhance recognition skills'],
        status: 'pending',
      },
      {
        id: 'act-2',
        day: 'monday',
        title: 'Turn-Taking Game',
        description: 'Play a simple board game focusing on waiting for turns',
        therapyType: 'behavioral',
        duration: 20,
        difficulty: 'medium',
        goals: ['Practice patience', 'Social interaction'],
        status: 'pending',
      },
      {
        id: 'act-3',
        day: 'tuesday',
        title: 'Fine Motor Skills - Beading',
        description: 'String large beads onto a shoelace',
        therapyType: 'occupational',
        duration: 15,
        difficulty: 'medium',
        goals: ['Hand-eye coordination', 'Fine motor development'],
        status: 'pending',
      },
      {
        id: 'act-4',
        day: 'wednesday',
        title: 'Emotion Recognition',
        description: 'Look at emotion cards and identify feelings',
        therapyType: 'behavioral',
        duration: 10,
        difficulty: 'easy',
        goals: ['Emotional awareness', 'Social skills'],
        status: 'pending',
      },
      {
        id: 'act-5',
        day: 'thursday',
        title: 'Sound Repetition Exercise',
        description: 'Repeat simple sounds and words after therapist',
        therapyType: 'speech',
        duration: 20,
        difficulty: 'medium',
        goals: ['Pronunciation', 'Verbal communication'],
        status: 'pending',
      },
      {
        id: 'act-6',
        day: 'friday',
        title: 'Sensory Play with Playdough',
        description: 'Explore different textures using playdough',
        therapyType: 'occupational',
        duration: 15,
        difficulty: 'easy',
        goals: ['Sensory processing', 'Tactile exploration'],
        status: 'pending',
      },
    ],
  };
};

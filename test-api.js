/**
 * Simple API Test Script
 * Run this after starting the server to test all endpoints
 * 
 * Usage: node test-api.js
 */

const API_URL = 'http://localhost:5000';

// Helper function to make requests
async function apiRequest(method, endpoint, body = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    const data = await response.json();
    return { status: response.status, data };
  } catch (error) {
    return { error: error.message };
  }
}

async function runTests() {
  console.log('🧪 Testing Survey API Endpoints\n');
  console.log('='.repeat(50));

  // Test 1: Health Check
  console.log('\n1️⃣ Testing Health Check...');
  const health = await apiRequest('GET', '/health');
  console.log('Status:', health.status);
  console.log('Response:', JSON.stringify(health.data, null, 2));

  // Test 2: Create a Survey
  console.log('\n2️⃣ Testing Create Survey...');
  const newSurvey = {
    title: 'Favorite Programming Language',
    question: 'What is your favorite programming language?',
    options: ['JavaScript', 'Python', 'Java', 'Go', 'Rust']
  };
  const createResult = await apiRequest('POST', '/api/surveys', newSurvey);
  console.log('Status:', createResult.status);
  console.log('Response:', JSON.stringify(createResult.data, null, 2));

  const surveyId = createResult.data?.data?._id;

  if (!surveyId) {
    console.log('\n❌ Could not create survey. Tests stopped.');
    return;
  }

  // Test 3: Get All Surveys
  console.log('\n3️⃣ Testing Get All Surveys...');
  const allSurveys = await apiRequest('GET', '/api/surveys');
  console.log('Status:', allSurveys.status);
  console.log('Count:', allSurveys.data?.count);
  console.log('Response:', JSON.stringify(allSurveys.data, null, 2));

  // Test 4: Get Single Survey
  console.log('\n4️⃣ Testing Get Survey by ID...');
  const singleSurvey = await apiRequest('GET', `/api/surveys/${surveyId}`);
  console.log('Status:', singleSurvey.status);
  console.log('Response:', JSON.stringify(singleSurvey.data, null, 2));

  // Test 5: Vote for Option (index 1 - Python)
  console.log('\n5️⃣ Testing Vote (option index 1)...');
  const vote1 = await apiRequest('POST', `/api/surveys/${surveyId}/vote`, { optionIndex: 1 });
  console.log('Status:', vote1.status);
  console.log('Response:', JSON.stringify(vote1.data, null, 2));

  // Test 6: Vote again (index 1 - Python)
  console.log('\n6️⃣ Testing Vote again (option index 1)...');
  const vote2 = await apiRequest('POST', `/api/surveys/${surveyId}/vote`, { optionIndex: 1 });
  console.log('Status:', vote2.status);
  console.log('Total votes for Python:', vote2.data?.data?.votes[1]);

  // Test 7: Vote for different option (index 0 - JavaScript)
  console.log('\n7️⃣ Testing Vote (option index 0)...');
  const vote3 = await apiRequest('POST', `/api/surveys/${surveyId}/vote`, { optionIndex: 0 });
  console.log('Status:', vote3.status);
  console.log('Total votes:', vote3.data?.data?.totalVotes);

  // Test 8: Invalid Vote (wrong index)
  console.log('\n8️⃣ Testing Invalid Vote (index 99)...');
  const invalidVote = await apiRequest('POST', `/api/surveys/${surveyId}/vote`, { optionIndex: 99 });
  console.log('Status:', invalidVote.status);
  console.log('Error:', invalidVote.data?.error);

  // Test 9: Delete Survey
  console.log('\n9️⃣ Testing Delete Survey...');
  const deleteResult = await apiRequest('DELETE', `/api/surveys/${surveyId}`);
  console.log('Status:', deleteResult.status);
  console.log('Response:', JSON.stringify(deleteResult.data, null, 2));

  // Test 10: Verify Deletion
  console.log('\n🔟 Verifying Survey is Deleted...');
  const deletedSurvey = await apiRequest('GET', `/api/surveys/${surveyId}`);
  console.log('Status:', deletedSurvey.status);
  console.log('Error:', deletedSurvey.data?.error);

  console.log('\n' + '='.repeat(50));
  console.log('✅ All tests completed!\n');
}

// Run the tests
runTests().catch(error => {
  console.error('❌ Test error:', error);
});


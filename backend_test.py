#!/usr/bin/env python3
"""
ALTITANS Backend API Test Suite
Testing SEBI-compliant Research Analyst website backend endpoints
"""

import requests
import json
import uuid
import os
from datetime import datetime

# Get base URL from environment
BASE_URL = os.getenv('NEXT_PUBLIC_BASE_URL', 'https://regulatory-vault-1.preview.emergentagent.com')
API_BASE = f"{BASE_URL}/api"

def test_health_check():
    """Test GET /api/ - Health check endpoint"""
    print("\n=== Testing Health Check Endpoint ===")
    try:
        response = requests.get(f"{API_BASE}/", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if 'message' in data and 'status' in data:
                print("✅ Health check endpoint working correctly")
                return True
            else:
                print("❌ Health check response missing required fields")
                return False
        else:
            print(f"❌ Health check failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Health check error: {str(e)}")
        return False

def test_contact_submission_valid():
    """Test POST /api/contact with valid data"""
    print("\n=== Testing Valid Contact Submission ===")
    try:
        # Use realistic data for SEBI research analyst context
        test_data = {
            "name": "Rajesh Kumar Sharma",
            "email": "rajesh.sharma@financecorp.in",
            "message": "I am interested in your equity research reports on mid-cap IT companies. Could you please share your latest recommendations and analysis methodology?"
        }
        
        response = requests.post(
            f"{API_BASE}/contact", 
            json=test_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 201:
            data = response.json()
            if data.get('success') and 'submissionId' in data:
                print("✅ Valid contact submission working correctly")
                return True, data.get('submissionId')
            else:
                print("❌ Valid submission response missing required fields")
                return False, None
        else:
            print(f"❌ Valid contact submission failed with status {response.status_code}")
            return False, None
            
    except Exception as e:
        print(f"❌ Contact submission error: {str(e)}")
        return False, None

def test_contact_submission_missing_fields():
    """Test POST /api/contact with missing required fields"""
    print("\n=== Testing Contact Submission - Missing Fields ===")
    try:
        # Test missing name
        test_data = {
            "email": "test@example.com",
            "message": "Test message"
        }
        
        response = requests.post(
            f"{API_BASE}/contact", 
            json=test_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 400:
            data = response.json()
            if 'error' in data:
                print("✅ Missing fields validation working correctly")
                return True
            else:
                print("❌ Missing fields response format incorrect")
                return False
        else:
            print(f"❌ Missing fields validation failed - expected 400, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Missing fields validation error: {str(e)}")
        return False

def test_contact_submission_invalid_email():
    """Test POST /api/contact with invalid email format"""
    print("\n=== Testing Contact Submission - Invalid Email ===")
    try:
        test_data = {
            "name": "Test User",
            "email": "invalid-email-format",
            "message": "Test message"
        }
        
        response = requests.post(
            f"{API_BASE}/contact", 
            json=test_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 400:
            data = response.json()
            if 'error' in data and 'email' in data.get('error', '').lower():
                print("✅ Invalid email validation working correctly")
                return True
            else:
                print("❌ Invalid email response format incorrect")
                return False
        else:
            print(f"❌ Invalid email validation failed - expected 400, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Invalid email validation error: {str(e)}")
        return False

def test_contact_retrieval():
    """Test GET /api/contact - Retrieve contact submissions"""
    print("\n=== Testing Contact Submissions Retrieval ===")
    try:
        response = requests.get(f"{API_BASE}/contact", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get('success') and 'data' in data and isinstance(data['data'], list):
                print("✅ Contact retrieval working correctly")
                print(f"Retrieved {len(data['data'])} submissions")
                return True
            else:
                print("❌ Contact retrieval response format incorrect")
                return False
        else:
            print(f"❌ Contact retrieval failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Contact retrieval error: {str(e)}")
        return False

def test_invalid_endpoint():
    """Test invalid endpoint handling"""
    print("\n=== Testing Invalid Endpoint Handling ===")
    try:
        response = requests.get(f"{API_BASE}/invalid-endpoint", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 404:
            data = response.json()
            if 'error' in data:
                print("✅ Invalid endpoint handling working correctly")
                return True
            else:
                print("❌ Invalid endpoint response format incorrect")
                return False
        else:
            print(f"❌ Invalid endpoint handling failed - expected 404, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Invalid endpoint test error: {str(e)}")
        return False

def main():
    """Run all backend API tests"""
    print("🚀 Starting ALTITANS Backend API Test Suite")
    print(f"Testing API at: {API_BASE}")
    
    results = {
        'health_check': False,
        'contact_submission_valid': False,
        'contact_submission_missing_fields': False,
        'contact_submission_invalid_email': False,
        'contact_retrieval': False,
        'invalid_endpoint': False
    }
    
    # Run all tests
    results['health_check'] = test_health_check()
    
    results['contact_submission_valid'], submission_id = test_contact_submission_valid()
    
    results['contact_submission_missing_fields'] = test_contact_submission_missing_fields()
    
    results['contact_submission_invalid_email'] = test_contact_submission_invalid_email()
    
    results['contact_retrieval'] = test_contact_retrieval()
    
    results['invalid_endpoint'] = test_invalid_endpoint()
    
    # Print summary
    print("\n" + "="*60)
    print("🧪 TEST RESULTS SUMMARY")
    print("="*60)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name}: {status}")
        if result:
            passed += 1
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All backend API tests PASSED!")
        return True
    else:
        print(f"⚠️  {total - passed} tests FAILED!")
        return False

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)
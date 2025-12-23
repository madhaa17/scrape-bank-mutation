// Debug utility untuk testing API calls
export const testBankService = async () => {
  try {
    const token = localStorage.getItem('token');
    console.log('Token:', token ? 'Present' : 'Missing');
    
    const { bankService } = await import('../services/bank.service');
    console.log('Calling bankService.getActiveBanks()...');
    
    const response = await bankService.getActiveBanks();
    console.log('Response:', response);
    console.log('Response type:', typeof response);
    console.log('Response.success:', response?.success);
    console.log('Response.data:', response?.data);
    
    return response;
  } catch (error) {
    console.error('Test error:', error);
    console.error('Error details:', {
      message: error?.message,
      response: error?.response,
      status: error?.status,
    });
    throw error;
  }
};

// Expose to window for console testing
if (typeof window !== 'undefined') {
  window.testBankService = testBankService;
}


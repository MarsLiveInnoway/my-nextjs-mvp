import { NextRequest, NextResponse } from 'next/server';

// LangFlow API configuration
const LANGFLOW_API_URL = 'https://disreputable-haunting-57pw4youtub4gv529v4-7861.app.github.dev/api/v1/run/80693ef8-b45b-49d0-a6a3-0bfb51d5e5cf?stream=false';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, sessionId } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Prepare the request to LangFlow API
    const langflowPayload = {
      output_type: 'chat',
      input_type: 'chat',
      input_value: message,
      session_id: sessionId || `session_${Date.now()}`,
    };

    console.log('Sending request to LangFlow:', langflowPayload);

    // Make the request to LangFlow
    const langflowResponse = await fetch(LANGFLOW_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(langflowPayload),
    });

    if (!langflowResponse.ok) {
      const errorText = await langflowResponse.text();
      console.error('LangFlow API error:', errorText);
      return NextResponse.json(
        { error: 'Failed to get response from LangFlow', details: errorText },
        { status: langflowResponse.status }
      );
    }

    const data = await langflowResponse.json();
    console.log('LangFlow response:', data);

    // Extract the response text from LangFlow's response structure
    // Adjust this based on the actual response structure from your LangFlow instance
    let responseText = '';

    if (data.outputs && Array.isArray(data.outputs) && data.outputs.length > 0) {
      const output = data.outputs[0];
      if (output.outputs && Array.isArray(output.outputs) && output.outputs.length > 0) {
        const messageOutput = output.outputs[0];
        if (messageOutput.results && messageOutput.results.message) {
          responseText = messageOutput.results.message.text || messageOutput.results.message;
        }
      }
    }

    // Fallback: if we can't find the text in the expected structure, return the full response
    if (!responseText) {
      responseText = JSON.stringify(data);
    }

    return NextResponse.json({
      response: responseText,
      sessionId: langflowPayload.session_id,
      fullData: data, // Include full data for debugging
    });

  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

const axios = require('axios');

async function streamStatus(streams, quality, doc) {
    let streamBlock = null;

    for (let i = 0; i < streams.length; i++) {
        if (streams[i].quality === quality) {
            streamBlock = streams[i];
            break;
        }
    }

    
    if (!streamBlock && streams.length > 0) {
        streamBlock = streams[0];
    }

    if (!streamBlock?.urls?.length) return null;

    let store = streamBlock.urls.sort((a, b) => a.priority - b.priority);

    for (let i = 0; i < store.length; i++) {
        try {
            let response = await axios.head(store[i].url, { timeout: 2500 });
           
            if (response.status === 200) {
                updateUrlStatus(doc, streamBlock.quality, store[i].url, "200");
                return store[i].url;
            } else {
                updateUrlStatus(doc, streamBlock.quality, store[i].url, "404");
            }
        } catch (error) {
            updateUrlStatus(doc, streamBlock.quality, store[i].url, "404");
        }
    }

    return null;
}


// Update status and lastChecked for a specific URL inside the doc
async function updateUrlStatus(doc, quality, url, status) {
    // console.log(status);
    const qualityBlock = doc.streamfrom.find(block => block.quality === quality);
    if (!qualityBlock) return;
    
    const targetUrl = qualityBlock.urls.find(entry => entry.url === url);
    if (!targetUrl) return;
    
    targetUrl.status = status;
    targetUrl.lastCheckedAt = new Date();

    // console.log(doc.streamfrom[1].urls[0])
    try {
        // cons
        await doc.save();
         
    } catch (err) {
        console.error("Failed to update status:", err.message);
    }
}

module.exports = streamStatus;

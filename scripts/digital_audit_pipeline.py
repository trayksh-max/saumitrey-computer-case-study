"""
Digital Presence Audit Script for Nehru Place Computer Repair Businesses
This script orchestrates the process of:
1. Parsing business data from CSV
2. Selecting Top 20 businesses based on rating >= 4.5 and low review counts
3. Performing digital presence audit using web searches and web fetching
4. Calculating opportunity scores
6. Generating output CSV and markdown report

Note: This script is designed to be run when web search tools are available.
For now, it contains the logic structure and placeholder functions.
"""

import csv
import re
import json
import time
from pathlib import Path
from urllib.parse import urljoin, urlparse
from typing import Dict, List, Optional, Tuple

PROJECT_ROOT = Path(__file__).resolve().parents[1]
RAW_DATA_FILE = PROJECT_ROOT / "data" / "raw" / "nehru_place_computer_repair_shops_raw.csv"
OPPORTUNITY_DATABASE_FILE = PROJECT_ROOT / "data" / "processed" / "opportunity_database.csv"
LEAD_REPORT_FILE = PROJECT_ROOT / "reports" / "research" / "nehru_place_lead_report.md"

# TODO: Replace these with actual tool calls when available
def web_search(query: str, num_results: int = 5) -> List[Dict[str, str]]:
    """
    Perform a web search and return results.
    This is a placeholder - replace with actual WebSearch tool call.
    """
    # Placeholder implementation
    print(f"[Web Search] {query}")
    # In actual implementation, this would call the WebSearch tool
    # and return list of {'title': str, 'url': str}
    return []

def web_fetch(url: str, prompt: str = "") -> str:
    """
    Fetch a URL and return content.
    This is a placeholder - replace with actual WebFetch tool call.
    """
    # Placeholder implementation
    print(f"[Web Fetch] {url}")
    # In actual implementation, this would call the WebFetch tool
    # and return markdown content of the page
    return f"[Content of {url}]"

def extract_email_from_text(text: str) -> Optional[str]:
    """Extract email address from text using regex."""
    email_pattern = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b'
    matches = re.findall(email_pattern, text)
    return matches[0] if matches else None

def extract_social_media_links(text: str, base_url: str) -> Dict[str, Optional[str]]:
    """
    Extract social media links from text.
    Returns dict with keys: instagram, facebook, linkedin, whatsapp
    """
    social_patterns = {
        'instagram': r'(?:https?://)?(?:www\.)?instagram\.com/[^\s"\'>]+',
        'facebook': r'(?:https?://)?(?:www\.)?facebook\.com/[^\s"\'>]+',
        'linkedin': r'(?:https?://)?(?:www\.)?linkedin\.com/(?:in|company)/[^\s"\'>]+',
        'whatsapp': r'(?:https?://)?(?:wa\.me|whatsapp\.com|chat\.whatsapp\.com)/[^\s"\'>]+'
    }

    results = {}
    for platform, pattern in social_patterns.items():
        matches = re.findall(pattern, text, re.IGNORECASE)
        if matches:
            # Take first match and normalize URL
            url = matches[0]
            if not url.startswith(('http:', 'https:')):
                url = 'https://' + url
            results[platform] = url
        else:
            results[platform] = None

    return results

def assess_website_quality(content: str, url: str) -> str:
    """
    Assess website quality based on content.
    Returns: Excellent, Good, Average, Poor, or No Website
    """
    if not content or content == "[No Website]":
        return "No Website"

    # Simple heuristics - can be enhanced
    quality_score = 0

    # Check for professional indicators
    if re.search(r'<meta name="viewport"', content, re.IGNORECASE):
        quality_score += 1  # Mobile responsive
    if 'https://' in url:
        quality_score += 1  # SSL
    if len(content) > 5000:  # substantial content
        quality_score += 1
    if re.search(r'(contact|about|services)', content, re.IGNORECASE):
        quality_score += 1  # Has important pages

    # Convert score to quality rating
    if quality_score >= 4:
        return "Excellent"
    elif quality_score >= 3:
        return "Good"
    elif quality_score >= 2:
        return "Average"
    else:
        return "Poor"

def assess_social_media_presence(platforms: Dict[str, Optional[str]]) -> str:
    """
    Assess overall social media presence.
    Returns: Strong, Moderate, Weak, None
    """
    # Count how many platforms have valid URLs
    active_platforms = sum(1 for url in platforms.values() if url is not None)

    if active_platforms == 0:
        return "None"
    elif active_platforms >= 3:
        return "Strong"
    elif active_platforms == 2:
        return "Moderate"
    else:  # active_platforms == 1
        return "Weak"

def extract_branding_excellence_indicators(content: str) -> bool:
    """
    Determine if branding appears excellent based on website content.
    This is a simplified heuristic.
    """
    # Look for professional design indicators
    indicators = [
        r'&copy;',  # Copyright notice
        r'All Rights Reserved',
        r'professional',
        r'expert',
        r'years? of experience',
        r'certified',
        r'licensed',
        r'\d{4}',  # Year in copyright
    ]

    score = 0
    for pattern in indicators:
        if re.search(pattern, content, re.IGNORECASE):
            score += 1

    # If we find several professional indicators, consider it excellent
    return score >= 3

def process_business(business: Dict) -> Dict:
    """
    Process a single business to gather digital presence data and calculate opportunity score.
    """
    print(f"Processing: {business['name']}")

    # Initialize result with basic data
    result = business.copy()

    # Step 1: Website Discovery
    search_query = f'"{business["name"]}" Nehru Place website'
    search_results = web_search(search_query, num_results=5)

    website_url = None
    for result_item in search_results:
        url = result_item['url']
        # Skip social media platforms and directories
        if any(domain in url.lower() for domain in [
            'facebook.com', 'instagram.com', 'linkedin.com',
            'justdial.com', 'sulekha.com', 'yellowpages',
            'google.com/maps', 'yelp.com', 'tripadvisor'
        ]):
            continue
        # Accept as potential website
        website_url = url
        break

    result['website'] = website_url if website_url else ""

    # Step 2: Website Analysis
    if website_url:
        # Fetch website content
        website_content = web_fetch(website_url)

        # Extract email
        email = extract_email_from_text(website_content)
        result['email'] = email if email else ""

        # Extract social media links from website
        social_links = extract_social_media_links(website_content, website_url)
        result['instagram'] = social_links['instagram'] or ""
        result['facebook'] = social_links['facebook'] or ""
        result['linkedin'] = social_links['linkedin'] or ""

        # Check for WhatsApp specifically (might not be in social links)
        whatsapp_patterns = [
            r'whatsapp[:\s]*)?\s*[\d\s\-\(\)]+',  # Text pattern
            r'wa\.me/',
            r'chat\.whatsapp\.com'
        ]
        whatsapp_found = False
        for pattern in whatsapp_patterns:
            if re.search(pattern, website_content, re.IGNORECASE):
                whatsapp_found = True
                break
        result['whatsapp_available'] = whatsapp_found

        # Assess website quality
        result['website_quality'] = assess_website_quality(website_content, website_url)

        # Assess branding excellence
        result['branding_excellent'] = extract_branding_excellence_indicators(website_content)
    else:
        # No website found
        result['website'] = ""
        result['email'] = ""
        result['instagram'] = ""
        result['facebook'] = ""
        result['linkedin'] = ""
        result['whatsapp_available'] = False
        result['website_quality'] = "No Website"
        result['branding_excellent'] = False

    # Step 3: Additional Social Media Searches (if not found on website)
    # Search for Instagram
    if not result['instagram']:
        ig_search = web_search(f'"{business["name"]}" Instagram Nehru Place', num_results=3)
        for item in ig_search:
            if 'instagram.com' in item['url'].lower():
                result['instagram'] = item['url']
                break

    # Search for Facebook
    if not result['facebook']:
        fb_search = web_search(f'"{business["name"]}" Facebook Nehru Place', num_results=3)
        for item in fb_search:
            if 'facebook.com' in item['url'].lower():
                result['facebook'] = item['url']
                break

    # Search for LinkedIn
    if not result['linkedin']:
        li_search = web_search(f'"{business["name"]}" LinkedIn Nehru Place', num_results=3)
        for item in li_search:
            if 'linkedin.com' in item['url'].lower():
                result['linkedin'] = item['url']
                break

    # Step 4: Assess Social Media Presence
    # For simplicity, we'll check if we found any social media links
    social_platforms = {
        'instagram': result['instagram'] if result['instagram'] else None,
        'facebook': result['facebook'] if result['facebook'] else None,
        'linkedin': result['linkedin'] if result['linkedin'] else None
    }
    result['social_presence'] = assess_social_media_presence(social_platforms)

    # Step 5: Calculate Opportunity Score
    score = 100  # Start from 100 points

    # Subtract: Professional website exists
    if result['website'] and result['website_quality'] != "No Website":
        score -= 30

    # Subtract: More than 500 reviews
    if business['review_count'] > 500:
        score -= 25

    # Subtract: Strong social media presence
    if result['social_presence'] == "Strong":
        score -= 20

    # Subtract: Excellent branding
    if result.get('branding_excellent', False):
        score -= 20

    # Add: No website
    if not result['website'] or result['website_quality'] == "No Website":
        score += 20

    # Add: Weak website (Average or Poor quality)
    if result['website_quality'] in ["Weak", "Average", "Poor"]:
        score += 15

    # Add: No Instagram
    if not result['instagram']:
        score += 10

    # Add: No Facebook
    if not result['facebook']:
        score += 10

    # Add: No WhatsApp
    if not result.get('whatsapp_available', False):
        score += 10

    # Add: Rating above 4.5 and fewer than 100 reviews
    if business['rating'] > 4.5 and business['review_count'] < 100:
        score += 15

    # Ensure score is within bounds
    score = max(0, min(100, score))
    result['opportunity_score'] = score

    # Step 6: Assign Lead Category
    if score >= 90:
        result['lead_category'] = "High Priority Lead"
    elif score >= 70:
        result['lead_category'] = "Good Lead"
    elif score >= 50:
        result['lead_category'] = "Medium Lead"
    else:
        result['lead_category'] = "Established Competitor"

    # Small delay to be respectful to servers
    time.sleep(0.5)

    return result

def parse_csv_businesses(filepath: str) -> List[Dict]:
    """
    Parse CSV file and return list of business dictionaries with basic info.
    Reuses logic from the archived initial parser.
    """
    businesses = []
    with open(filepath, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        # Skip first 3 rows (headers/empty)
        for _ in range(3):
            next(reader, None)

        for row in reader:
            if not row:  # skip empty rows
                continue

            # Extract basic fields (same as in parse_csv.py)
            if len(row) < 5:
                continue

            url = row[0].strip('"')
            name = row[1].strip('"')

            try:
                rating = float(row[2])
            except ValueError:
                rating = 0.0

            review_str = row[3].strip('"')
            review_str = review_str.strip('()')
            review_str = review_str.replace(',', '')
            try:
                review_count = int(review_str)
            except ValueError:
                review_count = 0

            # Quick extraction of address and phone (simplified)
            # In a full implementation, we'd use the detailed parsing from parse_csv.py
            # For now, we'll extract what we can easily
            address = ""
            phone = ""

            # Look for address: first column after separators that looks like an address
            sep_chars = {'·', '', '', ''}
            i = 5
            while i < len(row) and row[i] in sep_chars:
                i += 1
            if i < len(row):
                address = row[i].strip('"')
                i += 1
                # Skip more separators
                while i < len(row) and row[i] in sep_chars:
                    i += 1
                # Skip status
                if i < len(row):
                    i += 1
                # Skip separators
                while i < len(row) and row[i] in sep_chars:
                    i += 1
                # Skip hours
                if i < len(row):
                    i += 1
                # Skip separators
                while i < len(row) and row[i] in sep_chars:
                    i += 1
                # Get phone
                if i < len(row):
                    phone_candidate = row[i].strip('"')
                    if re.search(r'\d', phone_candidate) and len(phone_candidate) >= 5:
                        phone = phone_candidate

            businesses.append({
                'url': url,
                'name': name,
                'rating': rating,
                'review_count': review_count,
                'address': address,
                'phone': phone
            })

    return businesses

def select_top_20_candidates(businesses: List[Dict]) -> List[Dict]:
    """
    Select Top 20 businesses for digital audit.
    Criteria: Rating >= 4.5, then sort by rating desc, review count asc
    """
    # Filter by rating
    candidates = [b for b in businesses if b['rating'] >= 4.5]

    # Sort: primary by rating (descending), secondary by review count (ascending)
    candidates.sort(key=lambda x: (-x['rating'], x['review_count']))

    # Take top 20
    return candidates[:20]

def generate_csv_report(businesses: List[Dict], output_file: str):
    """Generate the opportunity_database.csv file."""
    fieldnames = [
        'Business Name', 'Rating', 'Review Count', 'Phone', 'Address',
        'Website', 'Email', 'Instagram', 'Facebook', 'LinkedIn',
        'WhatsApp Available', 'Website Quality', 'Social Presence',
        'Opportunity Score', 'Lead Category'
    ]

    with open(output_file, 'w', newline='', encoding='utf-8') as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()

        for biz in businesses:
            # Map internal keys to CSV column names
            row = {
                'Business Name': biz['name'],
                'Rating': f"{biz['rating']:.1f}",
                'Review Count': biz['review_count'],
                'Phone': biz.get('phone', ''),
                'Address': biz.get('address', ''),
                'Website': biz.get('website', ''),
                'Email': biz.get('email', ''),
                'Instagram': biz.get('instagram', ''),
                'Facebook': biz.get('facebook', ''),
                'LinkedIn': biz.get('linkedin', ''),
                'WhatsApp Available': 'Yes' if biz.get('whatsapp_available', False) else 'No',
                'Website Quality': biz.get('website_quality', 'No Website'),
                'Social Presence': biz.get('social_presence', 'None'),
                'Opportunity Score': biz['opportunity_score'],
                'Lead Category': biz['lead_category']
            }
            writer.writerow(row)

def generate_markdown_report(businesses: List[Dict], output_file: str):
    """Generate the research lead report file."""
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write("# Nehru Place Computer Repair Businesses - Digital Service Leads\n\n")
        f.write(f"*Generated on {time.strftime('%Y-%m-%d %H:%M:%S')}*\n\n")

        f.write("## Methodology\n\n")
        f.write("1. **Initial Selection**: Businesses with rating ≥ 4.5 and relatively low review counts\n")
        f.write("2. **Digital Presence Audit**: Website, email, social media (Instagram, Facebook, LinkedIn), WhatsApp availability\n")
        f.write("3. **Opportunity Scoring**: Based on website quality, social media presence, review count, and branding\n")
        f.write("4. **Lead Categorization**: \n")
        f.write("   - **90-100**: High Priority Lead\n")
        f.write("   - **70-89**: Good Lead\n")
        f.write("   - **50-69**: Medium Lead\n")
        f.write("   - **0-49**: Established Competitor\n\n")

        f.write("## Top 20 Businesses Ranked by Opportunity Score\n\n")

        # Sort by opportunity score descending
        sorted_businesses = sorted(businesses, key=lambda x: x['opportunity_score'], reverse=True)

        for i, biz in enumerate(sorted_businesses, 1):
            f.write(f"### {i}. {biz['name']}\n\n")
            f.write(f"- **Rating**: {biz['rating']:.1f}/5.0 ({biz['review_count']} reviews)\n")
            f.write(f"- **Opportunity Score**: {biz['opportunity_score']}/100\n")
            f.write(f"- **Lead Category**: {biz['lead_category']}\n")
            f.write(f"- **Address**: {biz.get('address', 'Not available')}\n")
            f.write(f"- **Phone**: {biz.get('phone', 'Not available')}\n")
            f.write(f"- **Website**: {biz.get('website', 'Not found')}\n")
            f.write(f"- **Email**: {biz.get('email', 'Not found')}\n")
            f.write(f"- **Instagram**: {biz.get('instagram', 'Not found')}\n")
            f.write(f"- **Facebook**: {biz.get('facebook', 'Not found')}\n")
            f.write(f"- **LinkedIn**: {biz.get('linkedin', 'Not found')}\n")
            f.write(f"- **WhatsApp Available**: {'Yes' if biz.get('whatsapp_available', False) else 'No'}\n")
            f.write(f"- **Website Quality**: {biz.get('website_quality', 'Not assessed')}\n")
            f.write(f"- **Social Media Presence**: {biz.get('social_presence', 'Not assessed')}\n\n")

            f.write("#### Why this is a good target:\n\n")
            if biz['lead_category'] == "High Priority Lead":
                f.write("- Excellent opportunity: High-rated business with limited online presence\n")
                f.write("- Hidden gem with potential for significant digital transformation\n")
            elif biz['lead_category'] == "Good Lead":
                f.write("- Solid opportunity: Good ratings with room for digital improvement\n")
                f.write("- Worth investing in digital services to compete better\n")
            elif biz['lead_category'] == "Medium Lead":
                f.write("- Moderate opportunity: Some digital presence exists but can be enhanced\n")
                f.write("- May need targeted improvements in specific areas\n")
            else:
                f.write("- Established competitor: Already has strong digital presence\n")
                f.write("- May require maintenance or advanced services rather than basic setup\n")

            f.write("\n#### Recommended Digital Services:\n\n")
            services_needed = []

            if biz.get('website_quality') in ["No Website", "Poor", "Average"]:
                services_needed.append("Website Development")
            if biz.get('website_quality') in ["Average", "Poor"]:
                services_needed.append("Website Redesign")
            if biz['review_count'] < 50:
                services_needed.append("Google Review Growth")
            if not biz.get('email'):
                services_needed.append("Email Setup/Integration")
            if not biz.get('instagram'):
                services_needed.append("Instagram Marketing Setup")
            if not biz.get('facebook'):
                services_needed.append("Facebook Page Setup/Optimization")
            if not biz.get('linkedin'):
                services_needed.append("LinkedIn Presence Setup")
            if not biz.get('whatsapp_available', False):
                services_needed.append("WhatsApp Business Integration")
            if biz.get('social_presence') in ["Weak", "None"]:
                services_needed.append("Social Media Management")
            # SEO is almost always beneficial
            services_needed.append("Search Engine Optimization (SEO)")
            # AI chatbot for lead generation
            services_needed.append("AI Chatbot for Customer Service")

            # Remove duplicates while preserving order
            seen = set()
            unique_services = []
            for service in services_needed:
                if service not in seen:
                    seen.add(service)
                    unique_services.append(service)

            for service in unique_services:
                f.write(f"- {service}\n")

            f.write("\n---\n\n")

        # Summary statistics
        f.write("## Summary Statistics\n\n")
        high_priority = sum(1 for b in businesses if b['lead_category'] == "High Priority Lead")
        good_lead = sum(1 for b in businesses if b['lead_category'] == "Good Lead")
        medium_lead = sum(1 for b in businesses if b['lead_category'] == "Medium Lead")
        established = sum(1 for b in businesses if b['lead_category'] == "Established Competitor")

        f.write(f"- **High Priority Leads (90-100)**: {high_priority} businesses\n")
        f.write(f"- **Good Leads (70-89)**: {good_lead} businesses\n")
        f.write(f"- **Medium Leads (50-69)**: {medium_lead} businesses\n")
        f.write(f"- **Established Competitors (0-49)**: {established} businesses\n")
        f.write(f"- **Total Businesses Analyzed**: {len(businesses)}\n\n")

        f.write("*End of Report*\n")

def main():
    """Main function to orchestrate the digital presence audit."""
    print("Starting Nehru Place Computer Repair Businesses Digital Presence Audit...")
    print("=" * 70)

    # Step 1: Parse CSV data
    print("Step 1: Parsing business data from CSV...")
    businesses = parse_csv_businesses(RAW_DATA_FILE)
    print(f"Found {len(businesses)} total businesses")

    # Step 2: Select top 20 candidates
    print("\nStep 2: Selecting Top 20 candidates for digital audit...")
    top_20 = select_top_20_candidates(businesses)
    print(f"Selected {len(top_20)} businesses for detailed audit")

    # Step 3: Perform digital presence audit on each business
    print("\nStep 3: Performing digital presence audit...")
    print("(This will involve web searches and fetching websites - may take several minutes)\n")

    audited_businesses = []
    for i, business in enumerate(top_20, 1):
        print(f"[{i}/{len(top_20)}] Processing: {business['name']}")
        audited = process_business(business)
        audited_businesses.append(audited)
        # Progress indicator
        if i % 5 == 0:
            print(f"  Completed {i} businesses...")

    print("\nDigital presence audit completed!\n")

    # Step 4: Generate output files
    print("Step 4: Generating output files...")
    generate_csv_report(audited_businesses, OPPORTUNITY_DATABASE_FILE)
    generate_markdown_report(audited_businesses, LEAD_REPORT_FILE)

    print("Files generated:")
    print(f"- {OPPORTUNITY_DATABASE_FILE}")
    print(f"- {LEAD_REPORT_FILE}")
    print("\nDone!")

if __name__ == "__main__":
    main()
